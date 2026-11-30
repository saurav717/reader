import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { t } from './lib/language';
import type { PointerEvent as ReactPointerEvent, ReactNode, SetStateAction } from 'react';
import { flushSync } from 'react-dom';
import { useStore } from './lib/store';
import type { View } from './types.view';
import { HIGHLIGHT_COLORS, type NavStyle } from './types';
import type { Screen } from './lib/assistant';
import { setQuote } from './lib/assistant';
import { followLight } from './lib/glassLight';
import { clearSelection, currentSelection, currentSelectionIn, explanationOnScreen, figureImages, paperText, pdfPageImages, pdfPagesInView, pdfPageTexts, pageOnScreen, trackSelection, visiblePassage } from './lib/screen';
import Assistant from './components/Assistant';
import { projectOnScreen } from './lib/projectScreen';
import MoveToDrive from './components/MoveToDrive';
import Explain from './components/Explain';
import { RailProgress } from './components/ExplainProgress';
import { colabNow, machineLabel, useClient as useColabClient } from './lib/colab';
import { explanationFor, setExplainDrive } from './lib/explain';
import { OPEN_PROJECT } from './lib/implementationProject';
import { notebookFor, runKey } from './lib/notebook';
import { cellsBlock } from './lib/notebookAsk';
import { explainDrive } from './lib/explainDrive';
import { notesDrive } from './lib/notesDrive';
import CollectionView from './components/CollectionView';
import ProjectsPage, { OPEN_SETTINGS, RailProjects, askForNewProject, lastProject, projectView } from './components/Projects';
import Nav, { EdgeTabs, PanelBar, type NavModel, type NavPanel } from './components/Nav';
import { projectsOf } from './lib/projects';
import JunkView from './components/JunkView';
import CommandPalette from './components/CommandPalette';
import Discover from './components/Discover';
import Library from './components/Library';
import NotesRail from './components/NotesRail';
import { DraftDock, useDraftDock } from './components/Overleaf';
import { RailCompute } from './components/Compute';
import { chipInRail } from './lib/compute';
import NotesWindow from './components/NotesWindow';
import NotesBoard from './components/NotesBoard';
import { CLOSE_EXPLAIN, OPEN_BOARD, OPEN_EXPLAIN, OPEN_NOTES, setNotesDrive } from './lib/notes';
import Learn from './components/Learn';
import LearnPage from './components/LearnPage';
import { OPEN_LEARN, OPEN_LEARN_PAGE, setLearnDrive } from './lib/learn';
import { learnDrive } from './lib/learnDrive';
import type { LearnNode } from './lib/learn';
import Reader from './components/Reader';
import Settings from './components/Settings';
import type { SettingsPlace } from './lib/openSettings';
import UsageView, { useIsOwner } from './components/UsageView';
import { currentAccount, isPass, passEmail } from './lib/api';
import Welcome from './components/Welcome';
import { LoadingScreen } from './components/NightScene';
import { syncLook } from './lib/look';
import GoogleRenewal from './components/GoogleRenewal';
import Home from './components/Home';
import { readHomePrefs, startVisit } from './lib/homeViews';
import Desk from './components/Desk';
import { keepSpotNow } from './lib/spot';
import { SIGN_IN_REQUIRED } from './lib/google';
import { canFullscreen, enterFullscreen, fullscreenElement, leaveFullscreen } from './lib/fullscreen';
import { CalendarIcon, ChartIcon, CodeIcon, GoogleMark, GridIcon, HighlighterIcon, HomeIcon, LibraryIcon, OpenBookIcon, SearchIcon, SettingsIcon, SparkleIcon } from './components/icons';
import { FINISHED_AT } from './lib/status';
import { addressWith, currentAddress, pathFor, placeFor } from './lib/route';
import Playground from './components/Playground';
import Calendar from './components/Calendar';
import Notetaker from './components/Notetaker';
import { OPEN_PLAYGROUND, configurePlaygroundDrive } from './lib/playground';
import { watchPlaygroundRuns } from './lib/playgroundRuns';
import { startJobWatch } from './lib/jobWatch';
import { RailRunBadge, RunDock, RunSwitcher, RunTabs } from './components/PlaygroundRuns';
import PlaygroundPeek from './components/PlaygroundPeek';
import { peekPlayground } from './lib/playgroundRuns';
import { useMoveGitHubToken } from './components/Connections';
import Tour, { type TourHost } from './components/Tour';
import { START_TOUR, tourSeen } from './lib/tour';
import Showcase, { type ShowcaseHost } from './components/Showcase';
import { START_SHOWCASE } from './lib/showcase';

const WELCOME_KEY = 'reader.welcomed';
const VIEW_KEY = 'reader.view';
/** Set for the life of the tab: a visit starts on Home, a reload stays where it was. */
const VISIT_KEY = 'reader.visit';
const LAYOUT_KEY = 'reader.layout';
const ASSISTANT_KEY = 'reader.assistant.open';
const ZEN_KEY = 'reader.zen';
const EXPLAIN_KEY = 'reader.explain.open';
const LEARN_KEY = 'reader.learn.page';
const NOTES_FLOAT_KEY = 'reader.notes.float';

/**
 * What a tab has open — its page, Explain, the assistant, zen, the floating
 * notes — is that tab's own, kept in sessionStorage: a reload keeps it, and a
 * second tab neither opens on the first one's page nor with its panels.
 * (localStorage is shared by every tab, so keeping these there made each new
 * or reloaded tab copy whichever tab moved last.)
 */
const tabState = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // private mode: this page load only
    }
  },
};

/** Which edge's panes are out while in zen mode: the top one is the reader's top bar. */
type Peek = 'left' | 'right' | 'top' | null;

/** Everything zen mode puts away, and the strips along the edges that bring it back. */
const ZEN_PANES = '.rail, .app > .panel, .dock, .reader-head';

/** How long the pointer may be off a pane before it slides back. */
const PEEK_LINGER_MS = 320;

/** How long the page takes to make room for the notes, or to take it back; `--slide-time` in the styles. */
const SLIDE_MS = 340;

/**
 * Below this width the dock is laid over the page rather than beside it
 * (`@media (max-width: 1080px)` in the styles), so there is no page to move.
 */
const BESIDE_MIN_WIDTH = 1080;

/**
 * Whether the paper is shown as its PDF, drawn as a book or in the browser's
 * viewer. A PDF is not made to move for the notes: they float over it instead.
 */
/** The rest of the window, for Ask AI: what is on screen outside `covered`, with the page's address and title. */
function pageNow(covered: string[] = []): Screen['page'] {
  const text = pageOnScreen(covered);
  return text ? { address: `${location.pathname}${location.search}`, title: document.title, text } : undefined;
}

function showingPdf(): boolean {
  return Boolean(document.querySelector('.main :is(.pdf-book, .pdf-frame)'));
}

function reducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** How far in from the window's edge a pointer is still at that edge. */
const EDGE_GAP = 16;

/** The edge of the window a point is at, if any; the top one stops short of the corners, as its strip does. */
function edgeAt(x: number, y: number): Peek {
  if (x <= EDGE_GAP) return 'left';
  if (x >= window.innerWidth - EDGE_GAP) return 'right';
  return y <= EDGE_GAP ? 'top' : null;
}

/** A key pressed while typing is text, not a shortcut. */
function isTyping(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  return Boolean(element && (element.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName)));
}

/** What the right-hand dock is showing, if anything. */
/** draft: a project's paper being written, when Settings puts the writing in the dock. */
type Dock = 'discover' | 'notes' | 'draft' | null;

interface Layout {
  libraryOpen: boolean;
  dock: Dock;
}

function readView(): View {
  // A link to a page — /paper/…, /collection/…, /playground — opens that page.
  // The bare address goes on as it always has: Home for a new visit, the page
  // left in this tab otherwise — and the address then follows that page.
  const place = typeof window === 'undefined' ? null : placeFor(currentAddress());
  if (place && (place.view.kind !== 'home' || place.usage)) {
    try {
      if (!sessionStorage.getItem(VISIT_KEY)) {
        sessionStorage.setItem(VISIT_KEY, '1');
        startVisit();
      }
    } catch {
      // private mode
    }
    return place.view;
  }
  // A new visit — signing in, a new tab — opens on Home, with the paper you
  // were reading one key away; reloading the tab keeps you where you were.
  try {
    if (!sessionStorage.getItem(VISIT_KEY)) {
      sessionStorage.setItem(VISIT_KEY, '1');
      startVisit();
      return { kind: 'home' };
    }
  } catch {
    return { kind: 'home' };
  }
  try {
    const raw = tabState.get(VIEW_KEY);
    if (raw) return JSON.parse(raw) as View;
  } catch {
    // fall through to the default
  }
  return { kind: 'home' };
}

const NARROW = 900;

/** The pages that are the Library: its lists and its collections. */
const LIBRARY_PAGES: View['kind'][] = ['all', 'reading', 'unread', 'finished', 'unsorted', 'junk', 'collection'];

function isNarrow(): boolean {
  return typeof window !== 'undefined' && window.innerWidth < NARROW;
}

function readLayout(): Layout {
  try {
    // This tab's panels; a new tab starts from the last ones chosen in any tab, a preference more than a page.
    const raw = tabState.get(LAYOUT_KEY) ?? localStorage.getItem(LAYOUT_KEY);
    if (raw) {
      const stored = JSON.parse(raw) as Partial<Layout>;
      if (typeof stored.libraryOpen === 'boolean') {
        return { libraryOpen: stored.libraryOpen, dock: stored.dock ?? null };
      }
    }
  } catch {
    // fall through to the default
  }
  // On a phone the panels are overlays, so opening one by default would hide
  // the page behind it.
  return isNarrow() ? { libraryOpen: false, dock: null } : { libraryOpen: true, dock: 'discover' };
}

export default function App() {
  const { ready, papers, collections, highlights, user, driveConnected, settings, askingTabs } = useStore();
  // A GitHub token still in this browser goes to Reader's server, sealed there, and leaves here.
  useMoveGitHubToken();
  const draftDock = useDraftDock();
  const [layout] = useState(readLayout);
  // The site's look, as the Worker keeps it (lib/look.ts): asked once, after the first paint.
  useEffect(() => {
    void syncLook();
  }, []);

  // Every change of page, and every pane put away or brought out, is one short
  // move where the browser can draw it (view transitions): the page cross-fades
  // and widens or narrows, the panes slide off and on at their edges
  // (styles.css, `data-moving`). Elsewhere, with motion reduced, or in zen
  // mode, whose panes slide by their own rules, at once. Changes made in the
  // same moment — a paper opened and the library put away — share one move.
  const moveQueue = useRef<(() => void)[] | null>(null);
  /** Set while a move applies its changes: what they set off in turn joins them. */
  const inMove = useRef(false);
  /** The latest move: only it takes the panes' names away when it ends. */
  const moving = useRef(0);
  const move = useCallback((update: () => void) => {
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (inMove.current) return update();
    if (moveQueue.current) return void moveQueue.current.push(update);
    if (!doc.startViewTransition || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.querySelector('.app.is-zen')) return update();
    moveQueue.current = [update];
    // The panes are named only for the move: named for good, each would hold
    // the popovers placed inside it.
    const root = document.documentElement;
    const current = ++moving.current;
    root.dataset.moving = 'on';
    const transition = doc.startViewTransition(() => {
      const updates = moveQueue.current ?? [];
      moveQueue.current = null;
      inMove.current = true;
      try {
        flushSync(() => updates.forEach((each) => each()));
      } finally {
        inMove.current = false;
      }
    }) as { finished?: Promise<unknown> } | undefined;
    const done = () => {
      if (moving.current === current) delete root.dataset.moving;
    };
    if (transition?.finished) transition.finished.then(done, done);
    else done();
  }, []);
  const [libraryOpen, setLibraryOpenNow] = useState(layout.libraryOpen);
  const setLibraryOpen = useCallback((next: SetStateAction<boolean>) => move(() => setLibraryOpenNow(next)), [move]);
  const [dock, setDockNow] = useState<Dock>(layout.dock);
  const setDock = useCallback((next: SetStateAction<Dock>) => move(() => setDockNow(next)), [move]);
  const [view, setViewNow] = useState<View>(readView);
  const setView = useCallback((next: View) => move(() => setViewNow(next)), [move]);
  /** For the keys, which are set up before openPaper is. */
  const openPaperRef = useRef<(id: string) => void>(() => {});
  /** The paper read last in this tab: what G, and the button under R, go back to from Home. */
  const [lastPaperId, setLastPaperId] = useState<string | null>(() => (view.kind === 'paper' ? view.id : null));
  /** The desk: the papers in progress at the page each was left on, over the one being read. */
  const [deskOpen, setDeskOpen] = useState(false);
  // On Home the library and the dock are put away, and come back as they were
  // when Home is left — unless one was opened on Home, which is then left be.
  const panelsBeforeHome = useRef<Layout | null>(null);
  const [selectedHighlightId, setSelectedHighlightId] = useState<string | null>(null);
  const [orphanIds, setOrphanIds] = useState<string[]>([]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  /** P's switcher, when Settings → Running playgrounds has it. */
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  /** Where Settings opens: a tab and a place in it, when a page asked for one (lib/openSettings.ts). */
  const [settingsAt, setSettingsAt] = useState<SettingsPlace>({});
  // The owner of the proxy — READER_TOKEN, or a Google sign-in named in
  // READER_OWNERS — gets a rail button for who uses it; nobody else sees one.
  const [usageOpen, setUsageOpenNow] = useState(() => typeof window !== 'undefined' && Boolean(placeFor(currentAddress())?.usage));
  const setUsageOpen = useCallback((next: SetStateAction<boolean>) => move(() => setUsageOpenNow(next)), [move]);
  // Usage is for the owner signed in now. A pass outlives the Google sign-in it
  // came from (weeks against an hour), so while the page asks to sign in or to
  // reconnect, Usage is neither offered nor shown; and a pass is only used for
  // the account it was given to. A site with no Google sign-in at all (a copy run
  // on READER_TOKEN alone) goes by the token, as before.
  const usesGoogle = Boolean(settings.googleClientId.trim());
  // Colab starts runtimes as the signed-in person, with this client ID: on every
  // page, not only where Explain is open, so a playground's Run has it too.
  useColabClient(settings.googleClientId.trim());
  // Projects follow the sign-in too: their list, and the choice of keeping a
  // project's files in Drive, are open from any page (a paper's "Implement"
  // makes one), so the playground store is told here, not on the Playground
  // page alone — a tab that never visited it was offered no Drive otherwise.
  const projectsClientId = settings.googleClientId.trim();
  useEffect(() => {
    configurePlaygroundDrive(driveConnected && projectsClientId ? { clientId: projectsClientId, folderName: settings.driveFolderName, account: currentAccount() ?? undefined } : null);
  }, [driveConnected, projectsClientId, settings.driveFolderName]);
  const signedInNow = !usesGoogle || (Boolean(user) && driveConnected);
  const heldToken = settings.proxyToken.trim();
  const ownToken = isPass(heldToken) && passEmail(heldToken)?.toLowerCase() !== user?.email?.toLowerCase() ? '' : heldToken;
  const isOwner = useIsOwner(signedInNow ? ownToken : '', signedInNow ? user?.email : null) && signedInNow;
  // Usage is a page of its own: it takes the main area, and the library and
  // the side panel step aside while it is open.
  const onUsage = usageOpen && isOwner;
  /** The Playground is a page of its own too: the library and the dock step aside for it. */
  const onPlayground = view.kind === 'playground' && !onUsage;
  /** So is the Calendar: the signed-in account's meetings, by day, week or month. */
  const onCalendar = view.kind === 'calendar' && !onUsage;
  /** And Learn: every topic set out to learn, and each track's map. */
  const onLearn = view.kind === 'learn' && !onUsage;
  /** A page that takes the whole window, with no library or dock beside it. */
  const onOwnPage = onPlayground || onCalendar || onLearn;
  // What the playgrounds are doing, followed on every page: a run goes on when its page is left.
  // (Each of its views reads it itself: what runs re-renders them each second, not the whole app.)
  useEffect(() => {
    startJobWatch();
    return watchPlaygroundRuns();
  }, []);
  const shows = settings.runningShows;
  /** The playground whose page is open, if one is. */
  const openPlayground = onPlayground && view.kind === 'playground' ? view.id : undefined;
  const goToPlayground = (id?: string) => {
    setUsageOpen(false);
    setView(id ? { kind: 'playground', id } : { kind: 'playground' });
  };
  /** The library list last on screen: where the Library goes back to, as a page. */
  const lastLibraryView = useRef<View>({ kind: 'all' });
  useEffect(() => {
    if (LIBRARY_PAGES.includes(view.kind)) lastLibraryView.current = view;
  }, [view]);
  /** The last page that was not the Playground or the Calendar: where the library's and the dock's buttons go back to from them. */
  const beforeOwnPage = useRef<View>({ kind: 'home' });
  useEffect(() => {
    if (view.kind !== 'playground' && view.kind !== 'calendar' && view.kind !== 'learn') beforeOwnPage.current = view;
  }, [view]);
  /** Off the Playground or the Calendar, for a panel's button: the page that was open before it, with the panel to show. */
  const leaveOwnPage = () => {
    if (view.kind === 'playground' || view.kind === 'calendar' || view.kind === 'learn') setView(beforeOwnPage.current);
  };
  const [welcomed, setWelcomed] = useState(() => localStorage.getItem(WELCOME_KEY) === 'true');
  // The guided tour: round the app once, on the first visit past the opening
  // screen; again whenever Settings or the palette asks (START_TOUR).
  const [tourOpen, setTourOpen] = useState(false);
  // The showcase: the app used on a real paper, from the tour's last card, Settings or the palette.
  const [showcaseOpen, setShowcaseOpen] = useState(false);
  useEffect(() => {
    const open = () => setTourOpen(true);
    const show = () => {
      setTourOpen(false);
      setShowcaseOpen(true);
    };
    window.addEventListener(START_TOUR, open);
    window.addEventListener(START_SHOWCASE, show);
    return () => {
      window.removeEventListener(START_TOUR, open);
      window.removeEventListener(START_SHOWCASE, show);
    };
  }, []);
  // Dismissing the opening screen is remembered for this page load only. A
  // sign-in is kept in this browser for the hour Google's token lasts, so a
  // reload comes back connected; once it has run out — there is no backend to
  // hold a refresh token — the visit starts disconnected, and offers to
  // reconnect before anything is collected that Drive would then have missed.
  const [skippedConnect, setSkippedConnect] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(() => tabState.get(ASSISTANT_KEY) === 'true');
  // Zen mode, while a paper is open: the rail, the library, the dock and the
  // reader's top bar step off the screen and wait at its edges. Hovering an edge brings that side's
  // panes out over the page, with a haze cast from them across it.
  const [zen, setZen] = useState(() => tabState.get(ZEN_KEY) === 'true');
  const [peek, setPeek] = useState<Peek>(null);
  // Opening the notes in zen mode keeps them out, beside the page: the page
  // slides left to make room for them, rather than having them laid over it.
  const [notesBeside, setNotesBeside] = useState(false);
  // What the dock held before the notes were brought out beside the page, to
  // go back to when they are put away: closed in zen, closed for good.
  const dockBeforeBeside = useRef<Dock>(null);
  // Outside zen, with the library and the dock both shut, opening the notes
  // slides them in from the right edge and the page gives way to them
  // smoothly, and closing them does the same backwards. `out` holds the dock
  // on screen while it leaves.
  const [dockSlide, setDockSlide] = useState<'in' | 'out' | null>(null);
  const slideTimer = useRef<number>();
  // The notes in a window of their own, floating over the page the way Ask
  // Claude does. They go there over a PDF or the explanation, which are not
  // made to move for them, and anywhere once popped out, which is remembered.
  const [notesWindow, setNotesWindow] = useState(false);
  // The open paper's notes full screen, on a board of their own.
  const [boardOpen, setBoardOpen] = useState(false);
  // Learn: a page of a track, over everything, the way Explain is; and a topic handed to Home's Learn tab.
  const [learnPage, setLearnPage] = useState<{ trackId: string; nodeId: string; /** Opened for its Studio: the page opens it as soon as it has one. */ studio?: boolean } | null>(() => {
    try {
      return JSON.parse(tabState.get(LEARN_KEY) || 'null') as { trackId: string; nodeId: string; studio?: boolean } | null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    tabState.set(LEARN_KEY, JSON.stringify(learnPage));
  }, [learnPage]);
  const [learnAsk, setLearnAsk] = useState<{ topic: string; context?: string; at: number } | null>(null);
  useEffect(() => {
    const onLearn = (event: Event) => {
      const detail = (event as CustomEvent<{ topic?: string; context?: string }>).detail ?? {};
      setExplainOpen(false);
      setLearnPage(null);
      setUsageOpen(false);
      setView({ kind: 'learn' });
      setLearnAsk({ topic: detail.topic ?? '', context: detail.context, at: Date.now() });
    };
    const onLearnPage = (event: Event) => {
      const detail = (event as CustomEvent<{ trackId: string; nodeId: string; studio?: boolean }>).detail;
      if (!detail?.trackId || !detail.nodeId) return;
      setExplainOpen(false);
      setLearnPage({ trackId: detail.trackId, nodeId: detail.nodeId, ...(detail.studio ? { studio: true } : {}) });
    };
    window.addEventListener(OPEN_LEARN, onLearn);
    window.addEventListener(OPEN_LEARN_PAGE, onLearnPage);
    return () => {
      window.removeEventListener(OPEN_LEARN, onLearn);
      window.removeEventListener(OPEN_LEARN_PAGE, onLearnPage);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // The paper on screen in a project's workspace (Read, or Code beside the
  // paper): Explain opens over it there as it does over the paper's own page.
  const [workspacePaper, setWorkspacePaper] = useState<string | null>(null);
  const notesWindowRef = useRef(notesWindow);
  notesWindowRef.current = notesWindow;
  const [notesFloat, setNotesFloat] = useState(() => tabState.get(NOTES_FLOAT_KEY) === 'true');
  useEffect(() => {
    tabState.set(NOTES_FLOAT_KEY, String(notesFloat));
  }, [notesFloat]);
  useEffect(() => () => window.clearTimeout(slideTimer.current), []);
  // Opening and closing the notes, which depend on what else is open; set
  // each render, and kept in refs so the key handler and the callbacks handed
  // to the reader stay the same.
  const openNotesRef = useRef<() => void>(() => undefined);
  const toggleNotesRef = useRef<() => void>(() => undefined);
  // Explain: the whole paper taught by Claude, over the reader the way zen mode is.
  const [explainOpen, setExplainOpen] = useState(() => tabState.get(EXPLAIN_KEY) === 'true');
  const toggleExplain = useCallback(() => setExplainOpen((current) => !current), []);
  useEffect(() => {
    tabState.set(EXPLAIN_KEY, String(explainOpen));
  }, [explainOpen]);
  // With Drive connected, an explanation is kept in the paper's folder too,
  // and fetched from there before Claude is asked to write it again.
  const papersNow = useRef(papers);
  papersNow.current = papers;
  // Set while rendering, not in an effect: Explain's own effect, which runs
  // first, looks in Drive as soon as it opens.
  useMemo(() => {
    const paperFor = (id: string) => papersNow.current.find((paper) => paper.id === id);
    const connected = driveConnected && settings.googleClientId.trim();
    setExplainDrive(connected ? explainDrive(paperFor, settings) : null);
    // The paper's notes, the same way: kept in its folder, and read back from there.
    setNotesDrive(connected ? notesDrive(paperFor, settings) : null);
    // Learn's tracks, under Learn/ in the same folder: read back from there, written there as they grow.
    setLearnDrive(connected ? learnDrive(settings) : null);
  }, [driveConnected, settings]);
  // The side the haze is drawn from outlives the peek, so it fades out in place.
  const [hazeSide, setHazeSide] = useState<Exclude<Peek, null>>('left');
  const peekTimer = useRef<number>();
  const appRef = useRef<HTMLDivElement>(null);
  const toggleZen = useCallback(() => {
    setZen((current) => !current);
    setPeek(null);
    // Zen mode puts every pane away, the notes too; opening them in it brings them back beside the page.
    setNotesBeside(false);
  }, []);

  useEffect(() => {
    tabState.set(ZEN_KEY, String(zen));
  }, [zen]);

  // Full screen: the whole display is the paper, as a film is — the browser's
  // own bars gone, and zen mode putting the app's away. Leaving it (Esc, F,
  // or the button) puts zen back the way it was.
  const [fullscreen, setFullscreen] = useState(() => Boolean(fullscreenElement()));
  const zenBeforeFullscreen = useRef<boolean | null>(null);
  const zenNow = useRef(zen);
  zenNow.current = zen;
  useEffect(() => {
    const onChange = () => {
      const on = Boolean(fullscreenElement());
      setFullscreen(on);
      if (!on && zenBeforeFullscreen.current !== null) {
        if (!zenBeforeFullscreen.current) setZen(false);
        zenBeforeFullscreen.current = null;
        setPeek(null);
      }
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);
  const toggleFullscreen = useCallback(() => {
    if (fullscreenElement()) {
      void leaveFullscreen();
      return;
    }
    zenBeforeFullscreen.current = zenNow.current;
    if (!zenNow.current) {
      setZen(true);
      setPeek(null);
      setNotesBeside(false);
    }
    enterFullscreen().catch(() => {
      // Refused — not from a click, or not allowed in this frame: zen as it was.
      if (zenBeforeFullscreen.current === false) setZen(false);
      zenBeforeFullscreen.current = null;
    });
  }, []);

  const peekIn = useCallback((side: Exclude<Peek, null>) => {
    window.clearTimeout(peekTimer.current);
    setPeek(side);
    setHazeSide(side);
  }, []);
  // Where the pointer last was, for asking what is under it now.
  const pointerAt = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointerAt.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  const peekNow = useRef<Peek>(null);
  peekNow.current = peek;
  // Leaving a pane lets it go after a moment, so a pointer crossing from the
  // rail to the library, or overshooting the edge, does not snap it shut. A
  // pane with the cursor in a text field stays out until the field is left.
  // So does one with the pointer still at its edge of the window: in the glass
  // theme the panes stand a little in from the edge, and a pointer resting in
  // that gap, where it brought the pane out, is not a pointer that has left.
  const peekOut = useCallback(() => {
    window.clearTimeout(peekTimer.current);
    peekTimer.current = window.setTimeout(() => {
      if (isTyping(document.activeElement) && document.activeElement?.closest(ZEN_PANES)) return;
      const at = pointerAt.current;
      if (at && peekNow.current && edgeAt(at.x, at.y) === peekNow.current) return;
      setPeek(null);
    }, PEEK_LINGER_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(peekTimer.current), []);

  useEffect(() => {
    tabState.set(ASSISTANT_KEY, String(assistantOpen));
  }, [assistantOpen]);

  useEffect(trackSelection, []);
  const lightOn = settings.glass && settings.glassLight > 0;
  useEffect(() => (lightOn ? followLight() : undefined), [lightOn]);

  // A selection from one paper is not on screen once another is open.
  const readingId = view.kind === 'paper' ? view.id : null;
  useEffect(clearSelection, [readingId]);

  // "Ask Claude" on a selection in the paper: open the window with the passage attached.
  useEffect(() => {
    const onAsk = (event: Event) => {
      setQuote((event as CustomEvent<{ text: string }>).detail?.text ?? '');
      setAssistantOpen(true);
    };
    window.addEventListener('reader:ask-claude', onAsk);
    return () => window.removeEventListener('reader:ask-claude', onAsk);
  }, []);

  // "Open notes" after keeping something; and, from a piece in the notes, the
  // Explain page it came from, or the paper under it.
  useEffect(() => {
    const onNotes = () => openNotesRef.current();
    // The board covers the page as Explain does, and takes its place.
    const onBoard = () => {
      setExplainOpen(false);
      setBoardOpen(true);
    };
    const onExplain = () => setExplainOpen(true);
    const offExplain = () => setExplainOpen(false);
    window.addEventListener(OPEN_NOTES, onNotes);
    window.addEventListener(OPEN_BOARD, onBoard);
    window.addEventListener(OPEN_EXPLAIN, onExplain);
    window.addEventListener(CLOSE_EXPLAIN, offExplain);
    return () => {
      window.removeEventListener(OPEN_NOTES, onNotes);
      window.removeEventListener(OPEN_BOARD, onBoard);
      window.removeEventListener(OPEN_EXPLAIN, onExplain);
      window.removeEventListener(CLOSE_EXPLAIN, offExplain);
    };
  }, []);

  // "All their papers" or "Add or read" on a card in the paper: the search
  // is Discover's, which is where a paper is added and opened from.
  const [discoverAsk, setDiscoverAsk] = useState<{ query: string; at: number; open?: string } | null>(null);
  // "Add papers" in a collection: Discover is where papers are added from, so
  // the press opens it — or, when it is open already, puts the cursor in its
  // search box, which is the part of it that press is asking for.
  const [discoverFocus, setDiscoverFocus] = useState(0);
  const addPapers = useCallback(() => {
    setDiscoverProject(null);
    setDock('discover');
    setDiscoverFocus(Date.now());
  }, []);
  // A project's own "Add papers": Discover adds to that project. Anywhere else it adds to a collection,
  // never to a project merely because its page is open.
  const [discoverProject, setDiscoverProject] = useState<string | null>(null);
  const addPapersToProject = useCallback(() => {
    setDiscoverProject(view.kind === 'project' ? view.id : null);
    setDock('discover');
    setDiscoverFocus(Date.now());
  }, [view]);
  useEffect(() => {
    if (discoverProject && !(view.kind === 'project' && view.id === discoverProject)) setDiscoverProject(null);
  }, [view, discoverProject]);
  useEffect(() => {
    const onDiscover = (event: Event) => {
      const detail = (event as CustomEvent<{ query: string; open?: string }>).detail;
      const query = detail?.query?.trim();
      if (!query) return;
      setDiscoverAsk({ query, at: Date.now(), open: detail.open });
      setDock('discover');
    };
    window.addEventListener('reader:discover', onDiscover);
    return () => window.removeEventListener('reader:discover', onDiscover);
  }, []);
  // A project asked for from anywhere (Explain's Project menu, an experiment's toast): Explain put away, the project shown.
  const opensOn = useRef(settings.projectOpensOn);
  opensOn.current = settings.projectOpensOn;
  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string; section?: string }>).detail;
      if (!detail?.id) return;
      setExplainOpen(false);
      setUsageOpen(false);
      setView(detail.section ? { kind: 'project', id: detail.id, mode: 'logbook', section: detail.section } : projectView(detail.id, opensOn.current));
    };
    window.addEventListener(OPEN_PROJECT, onOpen);
    return () => window.removeEventListener(OPEN_PROJECT, onOpen);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Reopening the tab should put you back on the paper you were reading.
  useEffect(() => {
    tabState.set(VIEW_KEY, JSON.stringify(view));
  }, [view]);

  // The address bar follows the page: each destination its own path, pushed
  // so Back goes where you were; the first one replaces the address the tab
  // opened on, keeping its query (a sign-in's answer) and its hash.
  const firstPath = useRef(true);
  useEffect(() => {
    const path = pathFor({ view, usage: usageOpen });
    const here = placeFor(currentAddress());
    if (window.location.pathname !== path.split('?')[0] || !here || pathFor(here) !== path) {
      if (firstPath.current) window.history.replaceState(window.history.state, '', `${addressWith(path, window.location.search)}${window.location.hash}`);
      else window.history.pushState({ reader: true }, '', path);
    }
    firstPath.current = false;
  }, [view, usageOpen]);
  // The tab's title names the page, so a history of them can be told apart.
  useEffect(() => {
    if (view.kind === 'playground' && view.id) return; // the playground names itself
    const lists: Partial<Record<View['kind'], string>> = { all: 'Library', reading: 'Reading', unread: 'Not started', finished: 'Finished', unsorted: 'Unsorted', junk: 'Junk', playground: 'Playground', projects: 'Projects', calendar: 'Calendar', learn: 'Learn' };
    const name = usageOpen
      ? 'Usage'
      : view.kind === 'paper'
        ? papers.find((paper) => paper.id === view.id)?.title
        : view.kind === 'collection' || view.kind === 'project'
          ? collections.find((collection) => collection.id === view.id)?.name
          : lists[view.kind];
    document.title = name ? `${name} · Koios` : 'Koios';
  }, [view, usageOpen, papers, collections]);
  // Settings asked for from a page that has no handle on it (a project's code, needing Colab set up).
  useEffect(() => {
    const onSettings = (event: Event) => {
      setSettingsAt((event as CustomEvent<SettingsPlace | undefined>).detail ?? {});
      setSettingsOpen(true);
    };
    window.addEventListener(OPEN_SETTINGS, onSettings);
    return () => window.removeEventListener(OPEN_SETTINGS, onSettings);
  }, []);
  // A playground asked for from elsewhere — a paper's notebook copied into one: Explain steps aside for it.
  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<{ id?: string }>).detail?.id;
      setExplainOpen(false);
      setUsageOpen(false);
      setView(id ? { kind: 'playground', id } : { kind: 'playground' });
    };
    window.addEventListener(OPEN_PLAYGROUND, onOpen);
    return () => window.removeEventListener(OPEN_PLAYGROUND, onOpen);
  }, []);
  // Back and Forward: the page the address names.
  useEffect(() => {
    const onPop = () => {
      const place = placeFor(currentAddress()) ?? { view: { kind: 'home' } as View };
      setUsageOpen(Boolean(place.usage));
      setView(place.view);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    // Put away for Home or a project's workspace is not a choice to remember: what is kept is how they were.
    const panels = JSON.stringify(panelsBeforeHome.current ?? panelsBeforeWorkspace.current ?? ({ libraryOpen, dock } satisfies Layout));
    tabState.set(LAYOUT_KEY, panels);
    localStorage.setItem(LAYOUT_KEY, panels);
  }, [libraryOpen, dock]);

  const onHome = view.kind === 'home';
  // Layout effects, here and below: the panes step aside in the same frame as
  // the page changes, so the move between pages carries them off with it.
  useLayoutEffect(() => {
    if (onHome) {
      if (!readHomePrefs().clearPanels || isNarrow() || panelsBeforeHome.current) return;
      panelsBeforeHome.current = { libraryOpen, dock };
      setLibraryOpen(false);
      setDock(null);
      return;
    }
    const before = panelsBeforeHome.current;
    if (!before) return;
    panelsBeforeHome.current = null;
    setLibraryOpen(before.libraryOpen);
    // Opening a paper may have asked for its notes already: that stands.
    setDock((current) => current ?? before.dock);
    // Only the move onto and off Home; the panels' own state is read, not followed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onHome]);
  // Reading is the page alone: the library steps aside when a paper opens and
  // comes back when it closes, unless it was opened by hand meanwhile. The dock
  // stays as it was, so notes asked for beside the page are there.
  const onPaper = view.kind === 'paper';
  const libraryBeforePaper = useRef<boolean | null>(null);
  useLayoutEffect(() => {
    if (onPaper) {
      if (libraryBeforePaper.current !== null || isNarrow()) return;
      libraryBeforePaper.current = libraryOpen;
      setLibraryOpen(false);
      return;
    }
    const before = libraryBeforePaper.current;
    if (before === null) return;
    libraryBeforePaper.current = null;
    setLibraryOpen((current) => current || before);
    // Only the move onto and off a paper.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPaper]);
  // A project's workspace is a paper beside its code, and its Write tab the paper
  // and its PDF: the library and the dock step aside on the way in, and come
  // back as they were on the way out.
  const inWorkspace = view.kind === 'project' && (view.mode === 'read' || view.mode === 'workspace' || view.mode === 'write');
  const panelsBeforeWorkspace = useRef<Layout | null>(null);
  useLayoutEffect(() => {
    if (inWorkspace) {
      if (panelsBeforeWorkspace.current || isNarrow()) return;
      panelsBeforeWorkspace.current = { libraryOpen, dock };
      setLibraryOpen(false);
      setDock(null);
      return;
    }
    const before = panelsBeforeWorkspace.current;
    if (!before) return;
    panelsBeforeWorkspace.current = null;
    setLibraryOpen((current) => current || before.libraryOpen);
    setDock((current) => current ?? before.dock);
    // Only the move onto and off the workspace.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inWorkspace]);
  /** A panel opened by hand on Home is the reader's choice, not something to undo on leaving. */
  const panelTouched = () => {
    panelsBeforeHome.current = null;
  };

  // A paper removed from the library must not leave the reader pointing at it.
  useEffect(() => {
    if (ready && view.kind === 'paper' && !papers.some((paper) => paper.id === view.id)) {
      setView({ kind: 'all' });
    }
  }, [ready, papers, view]);

  const readingNow = view.kind === 'paper';
  // A project's workspace with one of its papers up: Read, or Code beside the paper.
  const paperInWorkspace = view.kind === 'project' && (view.mode === 'read' || view.mode === 'workspace') ? workspacePaper : null;
  // Where a paper can be explained: its own page, or a project's workspace with one of its papers up.
  const explainNow = readingNow || paperInWorkspace !== null;
  useEffect(() => {
    if (view.kind === 'paper') setLastPaperId(view.id);
  }, [view]);
  // Back from Home: the paper read last in this tab, or — at the start of a
  // visit — the one last opened and not finished.
  const returnPaper = useMemo(() => {
    const last = lastPaperId ? papers.find((paper) => paper.id === lastPaperId) : undefined;
    if (last) return last;
    return papers
      .filter((paper) => paper.lastOpenedAt && paper.progress < FINISHED_AT)
      .sort((a, b) => (b.lastOpenedAt ?? '').localeCompare(a.lastOpenedAt ?? ''))[0];
  }, [lastPaperId, papers]);
  const returnRef = useRef(returnPaper);
  returnRef.current = returnPaper;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // G, on its own and not while typing, goes between Home and the paper being read.
      if (!event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'g' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette, .desk-scrim')) return;
        if (readingNow) {
          event.preventDefault();
          setView({ kind: 'home' });
          return;
        }
        if (view.kind === 'home' && returnRef.current) {
          event.preventDefault();
          openPaperRef.current(returnRef.current.id);
          return;
        }
      }
      // L, on its own and not while typing, opens Learn.
      if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'l' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette, .desk-scrim, .explain')) return;
        if (view.kind !== 'learn') {
          event.preventDefault();
          setUsageOpen(false);
          setView({ kind: 'learn' });
          return;
        }
      }
      // P, on its own and not while typing, opens the Playground.
      if (!event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'p' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette, .desk-scrim, .explain')) return;
        // With the switcher chosen, P opens it, on any page — the Playground's own too.
        if (settings.runningShows.switcher) {
          event.preventDefault();
          setSwitcherOpen(true);
          return;
        }
        if (view.kind !== 'playground') {
          event.preventDefault();
          setUsageOpen(false);
          setView({ kind: 'playground' });
          return;
        }
      }
      // R, on its own and not while typing, lays the papers in progress out as a desk.
      if (readingNow && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'r' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette, .desk-scrim')) return;
        event.preventDefault();
        if (view.kind === 'paper') keepSpotNow(view.id);
        setDeskOpen(true);
        return;
      }
      // B, on its own and not while typing, opens and shuts the notes board —
      // the paper's notes full screen. While it is open, the keys for what
      // is under it wait.
      if (readingNow && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'b' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette')) return;
        event.preventDefault();
        setExplainOpen(false);
        setBoardOpen((current) => !current);
        return;
      }
      if (document.querySelector('.notes-board:not(.layout-beside)') && !event.metaKey && !event.ctrlKey) return;
      // Z, on its own and not while typing, takes a paper in and out of zen mode.
      if (readingNow && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'z' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette')) return;
        event.preventDefault();
        toggleZen();
        return;
      }
      // F, the same way, takes the paper to the whole screen and back.
      if (readingNow && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'f' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette') || !canFullscreen()) return;
        event.preventDefault();
        toggleFullscreen();
        return;
      }
      // E, the same way, opens and closes the explanation of the paper — on its page, or in a project's workspace.
      if (explainNow && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'e' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette')) return;
        event.preventDefault();
        toggleExplain();
        return;
      }
      // H, the same way, opens and closes the highlights and notes beside the
      // page — and, with no paper open, the list of every paper's notes.
      if (!event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'h' && !isTyping(event.target)) {
        if (document.querySelector('.scrim, .sheet, .palette')) return;
        event.preventDefault();
        toggleNotesRef.current();
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
      // Summon and dismiss the Claude window from anywhere. ⌘\ is the key other
      // apps put a side panel on, and no browser claims it; ⌘J is the second
      // one. Shift is excluded: ⇧\ is `|`, and a shortcut that fires on two
      // characters is one you trigger by accident.
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && (event.key === '\\' || event.key.toLowerCase() === 'j')) {
        event.preventDefault();
        setAssistantOpen((current) => !current);
        return;
      }
      // ⌘⇧\, beside it, opens and closes the notes the same way, typing or not.
      // Matched on the key rather than the character, which Shift makes `|`.
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && !event.altKey && event.code === 'Backslash') {
        event.preventDefault();
        toggleNotesRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleZen, toggleExplain, toggleFullscreen, readingNow, explainNow, view, settings.runningShows.switcher]);

  // Full screen is for reading: leaving the paper leaves it too.
  useEffect(() => {
    if (!readingNow && fullscreenElement()) void leaveFullscreen();
  }, [readingNow]);

  /** `fromDiscover`: opened from Discover's pane, which stays — with its results and what it said about the save. */
  const openPaper = useCallback((id: string, fromDiscover = false) => {
    setUsageOpen(false);
    // Off Home, the panels come back in the same render as the paper: back
    // after it, they would narrow a page already scrolled to where it was left.
    const before = panelsBeforeHome.current;
    if (before) {
      panelsBeforeHome.current = null;
      setLibraryOpen(before.libraryOpen);
      setDock(before.dock);
    }
    setView({ kind: 'paper', id });
    setSelectedHighlightId(null);
    setOrphanIds([]);
    if (isNarrow()) {
      setLibraryOpen(false);
      setDock(null);
      return;
    }
    // A paper opens with its notes beside it; the notes window, if that is
    // where they are, turns to the paper by itself.
    if (!notesWindowRef.current && !fromDiscover) {
      window.clearTimeout(slideTimer.current);
      setDockSlide(null);
      setDock('notes');
    }
  }, []);

  // From a highlight on Home: the paper, with that highlight chosen in its notes.
  const openHighlight = useCallback(
    (paperId: string, highlightId: string) => {
      openPaper(paperId);
      setSelectedHighlightId(highlightId);
    },
    [openPaper],
  );

  openPaperRef.current = openPaper;
  const openFromDiscover = useCallback((id: string) => openPaper(id, true), [openPaper]);
  // From the progress in the rail: the paper, with its Explain page open on the page being written.
  const openFromProgress = useCallback(
    (id: string) => {
      openPaper(id);
      setBoardOpen(false);
      setExplainOpen(true);
    },
    [openPaper],
  );

  // The highlights pane comes forward when you write a note; a plain highlight
  // only moves a dock that is already open.
  const revealNotes = useCallback((force: boolean) => {
    if (force) openNotesRef.current();
    else setDock((current) => (current ? 'notes' : null));
  }, []);

  const dismissWelcome = useCallback(() => {
    localStorage.setItem(WELCOME_KEY, 'true');
    setWelcomed(true);
    setSkippedConnect(true);
  }, []);

  const onOrphans = useCallback((ids: string[]) => {
    setOrphanIds((current) =>
      current.length === ids.length && current.every((id, index) => id === ids[index]) ? current : ids,
    );
  }, []);

  /** What the Claude window may know about the page, read at the moment of sending. */
  const readScreen = useCallback(async (): Promise<Screen> => {
    // The project open on screen — a playground, or a research project's code — with its files.
    const project = (await projectOnScreen()) ?? undefined;
    const readingId = view.kind === 'paper' ? view.id : paperInWorkspace;
    if (readingId) {
      const paper = papers.find((p) => p.id === readingId);
      if (paper) {
        let fullText = paperText();
        let visible = visiblePassage();
        let mode = 'Reflow (the app’s own text rendering)';
        let images: Screen['images'];
        // In PDF mode nothing of the paper is in the page's own DOM: read the
        // file itself, and send the pages in view as pictures when we know them.
        const pdf = fullText ? null : pdfPageTexts();
        if (pdf) {
          try {
            const pages = await pdf;
            fullText = pages.map((text, index) => `[Page ${index + 1}]\n${text}`).join('\n\n');
            const inView = pdfPagesInView();
            visible = inView.map((number) => `[Page ${number}]\n${pages[number - 1] ?? ''}`).join('\n\n');
            images = pdfPageImages();
            mode = inView.length
              ? `PDF, ${document.querySelector('.pdf-book.is-scrolled') ? 'scrolled' : 'set as a book'} — ${inView.length > 1 ? `pages ${inView[0]}–${inView[inView.length - 1]}` : `page ${inView[0]}`} of ${pages.length} in view`
              : `PDF, in the browser’s own viewer (${pages.length} pages; which page is in view is not known to the app)`;
          } catch {
            mode = 'PDF (its text could not be read)';
          }
        } else if (!fullText) {
          mode = 'PDF (still loading)';
        }
        const kind = (color: string) => HIGHLIGHT_COLORS.find((c) => c.id === color)?.label ?? color;
        // The Explain page, when it is open over this paper: what it says, and what of it is in view.
        const explainPage = explainOpen ? explanationOnScreen() : null;
        const explained = explainPage ? explanationFor(paper.id)?.content : '';
        const explanation = explainPage && explained ? { text: explained, visible: explainPage.visible, layout: explainPage.layout, covers: explainPage.covers } : undefined;
        // Reflow mode: the figures and tables on screen go along as pictures, as a PDF's pages do — the paper's unless the explanation covers it, and the Explain page's own.
        if (fullText && !pdf) images = await figureImages({ paper: !explainPage?.covers });
        // The paper's notebook, whenever it has one: cell by cell, the runtime it is on, which cell runs now, and whether the Colab tab is the one on screen.
        const nb = explainOpen ? notebookFor(paper.id) : undefined;
        const colab = colabNow();
        const nbOpen = Boolean(document.querySelector('.nb-page'));
        const runningAt = colab.running ? (nb?.cells.findIndex((cell) => runKey(cell.id) === colab.running) ?? -1) : -1;
        const running = !colab.running ? undefined : runningAt >= 0 ? `cell ${runningAt + 1}` : colab.running.startsWith('nb:') ? 'a cell of the notebook' : 'a code cell of the Explanation or Implementation page, not the notebook';
        const notebook = nb ? { text: cellsBlock(nb.cells, colab.runs), runtime: colab.runtime && (colab.status === 'idle' || colab.status === 'busy') ? (colab.backend.kind === 'jupyter' ? colab.backend.server.name : machineLabel(colab.runtime)) : undefined, open: nbOpen, running } : undefined;
        // Everything else in the window — the top bars, the dock, the Implementation page, a dialog — less what already goes in its own block.
        const covered = [
          ...(fullText ? ['.paper-body', '.pdf-book'] : []),
          ...(explanation?.visible ? ['.explain-scroll'] : []),
          ...(notebook ? ['.nb-cells'] : []),
        ];
        return {
          project,
          page: pageNow(covered),
          where: notebook?.open ? 'Reading a paper, with its Colab notebook open' : explanation ? 'Reading a paper, with its Explain page open' : explainPage ? 'Reading a paper, with its Explain page open — nothing written on it yet; the page offers to start' : 'Reading a paper',
          paper: {
            id: paper.id,
            title: paper.title,
            authors: paper.authors,
            published: paper.published,
            venue: paper.venue,
            arxivId: paper.arxivId,
            doi: paper.doi,
            url: paper.landingUrl,
            abstract: paper.abstract,
            mode,
            progress: Math.round((paper.progress || 0) * 100),
          },
          fullText,
          visible,
          images,
          selection: currentSelection(),
          selectionIn: currentSelectionIn(),
          explanation,
          notebook,
          highlights: highlights
            .filter((h) => h.paperId === paper.id && !h.orphaned)
            .map((h) => ({ exact: h.exact, kind: kind(h.color), note: h.note, section: h.section })),
        };
      }
    }
    const name = view.kind === 'collection' || view.kind === 'project' ? collections.find((c) => c.id === view.id)?.name : undefined;
    const question = view.kind === 'project' ? collections.find((c) => c.id === view.id)?.project?.question : undefined;
    const where =
      view.kind === 'collection'
        ? `Browsing the collection “${name ?? 'Collection'}”`
        : view.kind === 'project'
          ? `${view.mode === 'workspace' ? 'In the workspace of' : 'Looking over'} the research project “${name ?? 'Project'}”${question ? `, which asks: ${question}` : ''}`
          : view.kind === 'projects'
            ? 'Looking over every research project side by side'
            : { home: 'On Home — the paper last read, what is in progress and the latest highlights', all: 'Browsing all papers', reading: 'Browsing papers being read', unread: 'Browsing papers not started', finished: 'Browsing finished papers', unsorted: 'Browsing unsorted papers', junk: 'Browsing the papers removed to Junk', paper: 'Browsing the library', playground: 'In the Playground — code of their own, not tied to one paper', calendar: 'On the Calendar page — their meetings, by day, week or month', learn: 'On the Learn page — the topics they have set out to learn, each mapped as pages written one at a time' }[view.kind];
    const library = Array.from(document.querySelectorAll('.paper-name'), (el) => el.textContent?.trim() ?? '').filter(Boolean);
    return { where: usageOpen ? 'On the Usage page — who has signed in, and what they used of the site’s accounts' : where, library, page: pageNow(), project };
  }, [view, papers, collections, highlights, explainOpen, paperInWorkspace, usageOpen]);

  const closeAssistant = useCallback(() => setAssistantOpen(false), []);

  const zenOn = zen && ready && view.kind === 'paper';

  // A tap anywhere off the panes puts them back — on a touch screen there is
  // no pointer to leave them. (A tap in the PDF viewer's own frame never
  // reaches the page; the pane goes back when the pointer leaves it instead.)
  useEffect(() => {
    if (!zenOn || !peek) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest(`${ZEN_PANES}, .zen-edge`)) return;
      window.clearTimeout(peekTimer.current);
      setPeek(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPeek(null);
    };
    window.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('keydown', onKey);
    };
  }, [zenOn, peek]);

  // The haze starts where the panes end. Their widths change with the window
  // and with what is open, so they are read off the panes themselves.
  useLayoutEffect(() => {
    const app = appRef.current;
    if (!app || !zenOn) return;
    const measure = () => {
      const left = Array.from(app.querySelectorAll<HTMLElement>(':scope > .rail, :scope > .panel'));
      const edge = left.reduce((most, element) => Math.max(most, element.offsetLeft + element.offsetWidth), 0);
      const dock = app.querySelector<HTMLElement>(':scope > .dock');
      app.style.setProperty('--zen-left', `${edge}px`);
      app.style.setProperty('--zen-right', `${dock ? window.innerWidth - dock.offsetLeft : 0}px`);
      // The top bar is placed in the page, not the window; its offsets ignore
      // the slide that hides it.
      const head = app.querySelector<HTMLElement>('.reader-head');
      const main = head?.parentElement;
      const bottom = head && main ? main.getBoundingClientRect().top + head.offsetTop + head.offsetHeight : 0;
      app.style.setProperty('--zen-top', `${bottom}px`);
    };
    measure();
    // A banner under the top bar makes it taller without the window changing.
    const head = app.querySelector('.reader-head');
    const observer = head ? new ResizeObserver(measure) : null;
    if (head) observer?.observe(head);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [zenOn, peek, libraryOpen, dock, notesBeside]);

  // Another paper, or none: the board was the last one's.
  const boardPaper = view.kind === 'paper' ? view.id : null;
  useEffect(() => setBoardOpen(false), [boardPaper]);

  // A first visit that reaches Home — signed in, or past the opening screen —
  // is shown round. One that lands on a paper by its link is left to read it;
  // the tour waits for Home. (Before the early return below: a hook.)
  const needsDriveNow = Boolean(settings.googleClientId.trim()) && !driveConnected;
  const needsSignInNow = SIGN_IN_REQUIRED && Boolean(settings.googleClientId.trim()) && !user;
  const welcomeNow = needsSignInNow || (!skippedConnect && (needsDriveNow || (!welcomed && !papers.length)));
  useEffect(() => {
    if (ready && !welcomeNow && view.kind === 'home' && !onUsage && !tourSeen()) setTourOpen(true);
  }, [ready, welcomeNow, view.kind, onUsage]);

  // Nothing of the library shows until it is read: from this browser, and —
  // signed in — from Drive, whose file is the library (store.tsx, `opened`).
  // The renewal prompt is here too, since that read may be what is waiting
  // on it.
  if (!ready) {
    return (
      <>
        <LoadingScreen label={user && driveConnected ? 'Reading your library from Drive' : 'Reading your library'} />
        {usesGoogle ? <GoogleRenewal clientId={settings.googleClientId.trim()} /> : null}
      </>
    );
  }

  // The opening screen is the Drive connection: it stands in front of the app
  // whenever Drive is configured but not connected, and steps aside the moment
  // it is. On a first visit, with nothing to connect to yet, it is still the
  // introduction it always was.
  const needsDrive = Boolean(settings.googleClientId.trim()) && !driveConnected;
  // On the site (SIGN_IN_REQUIRED), the app is behind a Google sign-in:
  // nobody gets past the opening screen without one, skipped or not.
  const needsSignIn = SIGN_IN_REQUIRED && Boolean(settings.googleClientId.trim()) && !user;
  const showWelcome = needsSignIn || (!skippedConnect && (needsDrive || (!welcomed && !papers.length)));
  const reading = view.kind === 'paper' ? view.id : null;
  const tourHost: TourHost = {
    hasPaper: papers.length > 0,
    atHome: view.kind === 'home' && !onUsage,
    reading: view.kind === 'paper',
    goHome: () => {
      setUsageOpen(false);
      setView({ kind: 'home' });
    },
    openPaper: () => {
      const paper = returnPaper ?? [...papers].sort((a, b) => (b.lastOpenedAt ?? '').localeCompare(a.lastOpenedAt ?? ''))[0];
      if (paper) openPaperRef.current(paper.id);
    },
    closePalette: () => setPaletteOpen(false),
    closeAssistant: () => setAssistantOpen(false),
    closeNotes: () => {
      if (notesShown) closeNotes();
    },
    leaveZen: () => {
      if (zen) toggleZen();
    },
  };
  const showcaseHost: ShowcaseHost = {
    goHome: () => {
      setUsageOpen(false);
      setView({ kind: 'home' });
    },
    reading: view.kind === 'paper' ? view.id : null,
    closeAssistant: () => setAssistantOpen(false),
    closeExplain: () => setExplainOpen(false),
  };
  // With no paper open the notes pane lists every paper's notes, a card to each.
  // The Draft tab goes when Settings no longer puts the writing in the dock: Discover takes its place.
  const dockPane: Dock = dock === 'draft' && !draftDock ? 'discover' : dock;
  const inZen = zenOn && !showWelcome;
  // What Explain is about: the paper on its own page, or the one up in a project's workspace.
  const explainedId = reading ?? paperInWorkspace;
  const explained = explainedId ? papers.find((paper) => paper.id === explainedId) : undefined;
  // In zen mode the right edge always has something to bring out: the dock as
  // it was left, or the highlights if it was shut — or Discover, when the
  // highlights are out in their window already.
  const shownDock: Dock = inZen ? dockPane ?? (notesWindow ? 'discover' : 'notes') : dockPane;
  // The notes out beside the page in zen mode: the dock stays out, and the page makes room for it.
  const besideInZen = inZen && notesBeside;
  // Whether the page has room to give: below this width the dock is laid over it.
  const pageCanMove = () => window.innerWidth > BESIDE_MIN_WIDTH && !reducedMotion();
  const notesDocked = inZen ? besideInZen && dockPane === 'notes' : dockPane === 'notes' && dockSlide !== 'out';
  const notesShown = notesWindow || notesDocked;
  // `docked`: into the dock whatever is on the page, as asked for from the window's bar.
  const openNotes = (docked = false) => {
    window.clearTimeout(slideTimer.current);
    const pageWouldMove = inZen || (!libraryOpen && (!dockPane || dockSlide === 'out'));
    if (!docked && (notesFloat || explainOpen || (pageWouldMove && showingPdf()))) {
      setNotesWindow(true);
      return;
    }
    setNotesWindow(false);
    // Only a page with nothing either side of it slides; otherwise the dock opens in a move, as every pane does.
    const slides = !inZen && !libraryOpen && (!dockPane || dockSlide === 'out') && pageCanMove();
    (slides ? setDockNow : setDock)('notes');
    if (inZen) {
      if (!notesBeside) dockBeforeBeside.current = dock;
      setNotesBeside(true);
      setPeek(null);
      setDockSlide(null);
      return;
    }
    if (slides) {
      setDockSlide('in');
      slideTimer.current = window.setTimeout(() => setDockSlide(null), SLIDE_MS);
    } else {
      setDockSlide(null);
    }
  };
  const closeDock = () => {
    window.clearTimeout(slideTimer.current);
    if (inZen) {
      if (notesBeside) {
        setNotesBeside(false);
        setDock(dockBeforeBeside.current);
      } else {
        setPeek(null);
      }
      return;
    }
    if (dockPane && !libraryOpen && pageCanMove()) {
      setDockSlide('out');
      slideTimer.current = window.setTimeout(() => {
        setDockNow(null);
        setDockSlide(null);
      }, SLIDE_MS);
    } else {
      setDock(null);
      setDockSlide(null);
    }
  };
  const closeNotes = () => (notesWindow ? setNotesWindow(false) : closeDock());
  const toggleNotes = () => (notesShown ? closeNotes() : openNotes());
  const popNotesOut = () => {
    setNotesFloat(true);
    closeDock();
    setNotesWindow(true);
  };
  const dockNotes = () => {
    setNotesFloat(false);
    openNotes(true);
  };
  openNotesRef.current = openNotes;
  toggleNotesRef.current = toggleNotes;
  // Which edge an element belongs to: its panes, or the strip that brings them out.
  // The dock does not count while it is out beside the page: it is not waiting to slide back.
  const sideOf = (target: EventTarget | null): Peek => {
    const element = target instanceof Element ? target.closest(`${ZEN_PANES}, .zen-edge`) : null;
    if (!element) return null;
    if (element.classList.contains('zen-edge')) return (element as HTMLElement).dataset.side as Peek;
    if (element.classList.contains('reader-head')) return 'top';
    if (element.classList.contains('dock')) return besideInZen ? null : 'right';
    return 'left';
  };
  // One pair of handlers for every pane: a hidden pane takes no pointer, so
  // the pointer is only ever over one that is out, or the strip at its edge.
  const zenPointer = inZen
    ? {
        onPointerOver: (event: ReactPointerEvent) => {
          const side = sideOf(event.target);
          if (side) peekIn(side);
        },
        onPointerOut: (event: ReactPointerEvent) => {
          if (!sideOf(event.relatedTarget)) peekOut();
        },
      }
    : {};
  const tabsShown = shows.tabs && !showWelcome && !onUsage;
  // Always the same wrapper, tabs or not: turning them on or off doesn't open the page afresh.
  const wrapTabs = (page: ReactNode) => (
    <div className="pr-col">
      {tabsShown ? <RunTabs current={openPlayground} onOpen={goToPlayground} /> : null}
      {navStyle === 'labelled' && !showWelcome && !inZen ? <PanelBar panels={navPanels} where={pageName} /> : null}
      {page}
      {navStyle === 'edge' && !showWelcome && !inZen ? <EdgeTabs panels={navPanels} /> : null}
    </div>
  );
  /** The rail's book is the paper that is open: nothing to go back to. */
  const readingReturn = view.kind === 'paper' && returnPaper?.id === view.id && !onUsage;

  // ------------------------------------------------ the navigation's model --
  // Every layout in Settings → Navigation is drawn from this (components/Nav.tsx);
  // the classic rail above keeps its own buttons, which do the same.
  // On a phone the wide layouts give way to the narrow rail with its tray.
  const navStyle: NavStyle = settings.navStyle === 'classic' ? 'classic' : isNarrow() ? 'zones' : settings.navStyle;
  const onLibraryPage = LIBRARY_PAGES.includes(view.kind) && !onUsage;
  const goHome = () => {
    setUsageOpen(false);
    setView({ kind: 'home' });
    if (isNarrow()) setLibraryOpen(false);
  };
  const toggleLibrary = () => {
    setUsageOpen(false);
    panelTouched();
    if (onOwnPage) {
      leaveOwnPage();
      setLibraryOpen(true);
      return;
    }
    setLibraryOpen(usageOpen ? true : !libraryOpen);
  };
  const toggleDiscover = () => {
    setUsageOpen(false);
    panelTouched();
    if (onOwnPage) {
      leaveOwnPage();
      setDock('discover');
      return;
    }
    setDock(dockPane === 'discover' && !usageOpen ? null : 'discover');
  };
  const toggleNotesPanel = () => {
    setUsageOpen(false);
    panelTouched();
    if (onOwnPage) {
      leaveOwnPage();
      setDock('notes');
      return;
    }
    toggleNotes();
  };
  /** The Library as a page: the list it was last on, with its collections beside it. */
  const goLibrary = () => {
    setUsageOpen(false);
    panelTouched();
    setLibraryOpen(true);
    if (!onLibraryPage) setView(lastLibraryView.current);
  };
  const accountButton = (
    <button
      type="button"
      className="icon-btn"
      onClick={() => setSettingsOpen(true)}
      aria-label={user ? `Settings — signed in as ${user.email}` : 'Sign in and settings'}
      title={user ? user.email : 'Sign in with Google'}
    >
      {user ? (
        user.picture ? (
          <img className="avatar" src={user.picture} alt="" />
        ) : (
          <span className="avatar-fallback" aria-hidden="true">
            {user.name.slice(0, 1).toUpperCase()}
          </span>
        )
      ) : (
        <GoogleMark size={19} />
      )}
    </button>
  );
  const navPanels: NavPanel[] = [
    { key: 'library', label: t('Library'), title: 'Your collections, beside the page', icon: <LibraryIcon size={17} />, on: libraryOpen && !onOwnPage && !onUsage, onClick: toggleLibrary, side: 'left' },
    { key: 'discover', label: t('Discover'), title: 'Search the indexes, beside the page', icon: <SearchIcon size={17} />, on: dockPane === 'discover' && !onOwnPage && !onUsage, onClick: toggleDiscover, side: 'right' },
    { key: 'notes', label: t('Notes'), title: 'Highlights and notes, beside the page (H, or ⌘⇧\\)', icon: <HighlighterIcon size={17} />, on: notesShown && !onOwnPage && !onUsage, onClick: toggleNotesPanel, side: 'right' },
    { key: 'ask', label: t('Ask AI'), title: 'Ask AI, in a window over the page (⌘\\)', icon: <SparkleIcon size={17} />, on: assistantOpen, onClick: () => setAssistantOpen(!assistantOpen), side: 'float' },
  ];
  const navModel: NavModel = {
    onBrand: goHome,
    brandActive: view.kind === 'home' && !onUsage && !showWelcome,
    pages: [
      { key: 'home', label: t('Home'), title: 'Home — G goes between Home and the paper you are reading', icon: <HomeIcon size={19} />, active: view.kind === 'home' && !onUsage && !showWelcome, onClick: goHome },
      ...(returnPaper && !showWelcome
        ? [{ key: 'reading', label: t('Reading'), title: readingReturn ? `${returnPaper.title} — G goes Home` : `Back to ${returnPaper.title} — G`, icon: <OpenBookIcon size={19} />, active: readingReturn, aside: 'G', onClick: () => !readingReturn && openPaper(returnPaper.id) }]
        : []),
      { key: 'library', label: t('Library'), title: 'The Library: your papers and collections', icon: <LibraryIcon size={19} />, active: onLibraryPage, aside: String(papers.length), onClick: goLibrary },
      { key: 'projects', label: t('Projects'), title: 'Every project, side by side', icon: <GridIcon size={19} />, active: view.kind === 'projects' && !onUsage, onClick: () => (setUsageOpen(false), setView({ kind: 'projects' })) },
      { key: 'playground', label: t('Code'), title: 'Playground — code of your own, on Colab, your PC or a GPU elsewhere (P)', icon: <CodeIcon size={19} />, active: onPlayground, badge: shows.dock ? <RailRunBadge onOpen={goToPlayground} /> : undefined, onClick: () => (setUsageOpen(false), setView({ kind: 'playground' })) },
      { key: 'learn', label: t('Learn'), title: 'Learn — a topic of your own, mapped as pages written one at a time; everything you have set out to learn (L)', icon: <SparkleIcon size={19} />, active: onLearn, onClick: () => (setUsageOpen(false), setView({ kind: 'learn' })) },
      ...(usesGoogle ? [{ key: 'calendar', label: t('Calendar'), title: 'Calendar — your meetings, by day, week or month', icon: <CalendarIcon size={19} />, active: onCalendar, onClick: () => (setUsageOpen(false), setView({ kind: 'calendar' })) }] : []),
      ...(isOwner ? [{ key: 'usage', label: t('Usage'), title: 'Usage — who has signed in, and what they used on your accounts', icon: <ChartIcon size={19} />, active: onUsage, onClick: () => setUsageOpen(!usageOpen) }] : []),
    ],
    projects: showWelcome
      ? []
      : projectsOf(collections).map((project) => ({
          id: project.id,
          name: project.name,
          color: project.color,
          active: view.kind === 'project' && view.id === project.id && !onUsage,
          title: `${project.name}${project.project.question ? ` — ${project.project.question}` : ''}`,
          count: papers.filter((paper) => paper.collectionIds.includes(project.id)).length,
        })),
    projectNav: settings.projectNav,
    currentProject: view.kind === 'project' ? view.id : lastProject() ?? undefined,
    onBoard: () => (setUsageOpen(false), setView({ kind: 'projects' })),
    onNewProject: () => {
      setUsageOpen(false);
      askForNewProject();
      setView({ kind: 'projects' });
    },
    onNoProject: goLibrary,
    onProject: (id) => (setUsageOpen(false), setView(projectView(id, settings.projectOpensOn))),
    projectsAfter: 'projects',
    panels: navPanels,
    progress: !showWelcome ? <RailProgress showing={explainOpen && explained ? explained.id : null} onOpen={openFromProgress} /> : undefined,
    account: accountButton,
    compute: chipInRail(settings) && !showWelcome ? (labelled: boolean) => <RailCompute labelled={labelled} /> : undefined,
    onSettings: () => setSettingsOpen(true),
    settingsIcon: <SettingsIcon size={19} />,
    settingsTitle: driveConnected ? 'Settings — Drive connected' : 'Settings',
  };
  const pageName = onUsage
    ? 'Usage'
    : view.kind === 'paper'
      ? 'Reading'
      : view.kind === 'home'
        ? 'Home'
        : view.kind === 'projects' || view.kind === 'project'
          ? 'Projects'
          : view.kind === 'playground'
            ? 'Playground'
            : view.kind === 'calendar'
              ? 'Calendar'
              : view.kind === 'learn'
                ? 'Learn'
                : 'Library';
  return (
    <div
      ref={appRef}
      className={`app${inZen ? ` is-zen haze-${settings.zenHaze}` : ''}${inZen && fullscreen ? ' is-fullscreen' : ''}${inZen && peek ? ` peek-${peek}` : ''}${besideInZen ? ' notes-beside' : ''}${!inZen && dockSlide ? ` dock-slide-${dockSlide}` : ''}`}
      {...zenPointer}
    >
      {/* The stars behind the panes, under Koios with the sky on (styles.css, `.koios-sky`). */}
      <div className="koios-sky" aria-hidden="true" />
{showWelcome ? null : navStyle === 'classic' ? (
      <nav className="rail" aria-label="Primary">
        <button
          type="button"
          className="brand"
          aria-label="Home"
          aria-current={view.kind === 'home' && !onUsage && !showWelcome ? 'page' : undefined}
          title="Home — press G to go between Home and the paper you are reading"
          onClick={() => {
            setUsageOpen(false);
            setView({ kind: 'home' });
            if (isNarrow()) setLibraryOpen(false);
          }}
        >
          R
        </button>
        {/* The paper being read, right under Home: the way back into it from
            anywhere else, and — while it is open — where you are, like R on Home. */}
        {returnPaper && !showWelcome ? (
          <button
            type="button"
            className={`icon-btn rail-return${readingReturn ? ' is-active' : ''}`}
            aria-current={readingReturn ? 'page' : undefined}
            aria-label={readingReturn ? `Reading ${returnPaper.title} (G goes Home)` : `Back to reading ${returnPaper.title} (G)`}
            title={readingReturn ? `${returnPaper.title} — G goes Home` : `Back to ${returnPaper.title} — G`}
            onClick={() => {
              if (readingReturn) return;
              openPaper(returnPaper.id);
            }}
          >
            <OpenBookIcon size={19} />
          </button>
        ) : null}
        <button
          type="button"
          className="icon-btn"
          aria-pressed={libraryOpen && !onOwnPage}
          aria-label="Library"
          title="Library — your collections and what you are reading"
          onClick={() => {
            setUsageOpen(false);
            panelTouched();
            if (onOwnPage) {
              leaveOwnPage();
              setLibraryOpen(true);
              return;
            }
            setLibraryOpen(usageOpen ? true : !libraryOpen);
          }}
        >
          <LibraryIcon size={19} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-pressed={dockPane === 'discover' && !onOwnPage}
          aria-label="Discover papers"
          title="Discover"
          onClick={() => {
            setUsageOpen(false);
            panelTouched();
            if (onOwnPage) {
              leaveOwnPage();
              setDock('discover');
              return;
            }
            setDock(dockPane === 'discover' && !usageOpen ? null : 'discover');
          }}
        >
          <SearchIcon size={19} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-pressed={notesShown && !onOwnPage}
          aria-label="Highlights and notes"
          title="Highlights and notes (H, or ⌘⇧\)"
          onClick={() => {
            setUsageOpen(false);
            panelTouched();
            if (onOwnPage) {
              leaveOwnPage();
              setDock('notes');
              return;
            }
            toggleNotes();
          }}
        >
          <HighlighterIcon size={19} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-pressed={assistantOpen}
          aria-label="Ask AI"
          title={assistantOpen ? 'Ask AI is open — click to close it (⌘\\)' : 'Ask AI about this paper (⌘\\)'}
          onClick={() => setAssistantOpen(!assistantOpen)}
        >
          <SparkleIcon size={19} />
        </button>
        <div className="rail-run">
        <button
          type="button"
          className={`icon-btn rail-playground${onPlayground ? ' is-active' : ''}`}
          aria-current={onPlayground ? 'page' : undefined}
          aria-label="Playground"
          title="Playground — code of your own, on Colab, your PC or a GPU elsewhere (P)"
          onClick={() => {
            setUsageOpen(false);
            setView({ kind: 'playground' });
          }}
        >
          <CodeIcon size={19} />
        </button>
        {shows.dock ? <RailRunBadge onOpen={goToPlayground} /> : null}
        </div>
        {usesGoogle ? (
          <button
            type="button"
            className={`icon-btn${onCalendar ? ' is-active' : ''}`}
            aria-current={onCalendar ? 'page' : undefined}
            aria-label="Calendar"
            title="Calendar — your meetings, by day, week or month"
            onClick={() => {
              setUsageOpen(false);
              setView({ kind: 'calendar' });
            }}
          >
            <CalendarIcon size={19} />
          </button>
        ) : null}
        {chipInRail(settings) && !showWelcome ? <RailCompute /> : null}
        {!showWelcome ? (
          <RailProjects
            current={view.kind === 'project' && !onUsage ? view.id : undefined}
            onBoardActive={view.kind === 'projects' && !onUsage}
            onBoard={() => {
              setUsageOpen(false);
              setView({ kind: 'projects' });
            }}
            onOpen={(id) => {
              setUsageOpen(false);
              setView(projectView(id, settings.projectOpensOn));
            }}
          />
        ) : null}
        {isOwner ? (
          <button
            type="button"
            className="icon-btn"
            aria-pressed={usageOpen}
            aria-label="Usage"
            title="Usage — who has signed in, and what they used on your accounts"
            onClick={() => setUsageOpen(!usageOpen)}
          >
            <ChartIcon size={19} />
          </button>
        ) : null}
        <div style={{ flexGrow: 1 }} />
        {/* A page goes on being written with Explain closed: how far it has got, from anywhere. */}
        {!showWelcome ? <RailProgress showing={explainOpen && explained ? explained.id : null} onOpen={openFromProgress} /> : null}
        <button
          type="button"
          className="icon-btn"
          onClick={() => setSettingsOpen(true)}
          aria-label={user ? `Settings — signed in as ${user.email}` : 'Sign in and settings'}
          title={user ? user.email : 'Sign in with Google'}
        >
          {user ? (
            user.picture ? (
              <img className="avatar" src={user.picture} alt="" />
            ) : (
              <span className="avatar-fallback" aria-hidden="true">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
            )
          ) : (
            <GoogleMark size={19} />
          )}
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={() => setSettingsOpen(true)}
          aria-label="Settings"
          title={driveConnected ? 'Settings — Drive connected' : 'Settings'}
        >
          <SettingsIcon size={19} />
        </button>
      </nav>
      ) : (
        <Nav style={navStyle} model={navModel} />
      )}

      {libraryOpen && !showWelcome && !onUsage && !onOwnPage ? (
        <Library
          view={view}
          activePaperId={reading}
          onSelect={(next) => {
            setView(next);
            if (isNarrow()) setLibraryOpen(false);
          }}
          onOpenPaper={openPaper}
          onClose={() => setLibraryOpen(false)}
        />
      ) : null}

      {/* With tabs chosen, the open playgrounds sit in a strip above whatever page is open. */}
      {wrapTabs(onUsage ? (
        <UsageView />
      ) : showWelcome ? (
        // A tab opened beside a signed-in one is handed its sign-in in a moment: no reconnect screen flashes up first.
        askingTabs && (needsSignIn || needsDrive) ? (
          <main className="main" aria-busy="true" />
        ) : (
          <Welcome onDismiss={dismissWelcome} />
        )
      ) : view.kind === 'paper' ? (
        <Reader
          paperId={view.id}
          notesOpen={notesShown}
          selectedHighlightId={selectedHighlightId}
          onBack={() => setView(collections[0] ? { kind: 'collection', id: collections[0].id } : { kind: 'all' })}
          onHome={() => setView({ kind: 'home' })}
          onToggleNotes={toggleNotes}
          onNotes={revealNotes}
          onToggleSidebar={() => setLibraryOpen(!libraryOpen)}
          zen={inZen}
          onToggleZen={toggleZen}
          fullscreen={fullscreen}
          onToggleFullscreen={canFullscreen() ? toggleFullscreen : undefined}
          explaining={explainOpen}
          onToggleExplain={toggleExplain}
          onSelectHighlight={setSelectedHighlightId}
          onOrphans={onOrphans}
        />
      ) : view.kind === 'home' ? (
        <Home returnTo={returnPaper} returnFromThisVisit={Boolean(lastPaperId && returnPaper?.id === lastPaperId)} onOpenPaper={openPaper} onOpenHighlight={openHighlight} onSearch={() => setPaletteOpen(true)} onDiscover={addPapers} onShowNotes={() => openNotesRef.current()} onOpenProject={(id) => (setUsageOpen(false), setView(projectView(id, settings.projectOpensOn)))} />
      ) : view.kind === 'learn' ? (
        <LearnPage id={view.id} ask={learnAsk ?? undefined} onOpen={(id) => setView(id ? { kind: 'learn', id } : { kind: 'learn' })} onOpenPaper={openPaper} />
      ) : view.kind === 'playground' ? (
        <Playground id={view.id} onOpen={(id) => setView(id ? { kind: 'playground', id } : { kind: 'playground' })} onOpenPaper={openPaper} />
      ) : view.kind === 'calendar' ? (
        <Calendar onOpenSettings={() => (setSettingsAt({ tab: 'account' }), setSettingsOpen(true))} onOpenProject={(id, section) => (setUsageOpen(false), setView(section ? { kind: 'project', id, mode: 'logbook', section } : projectView(id, settings.projectOpensOn)))} />
      ) : view.kind === 'projects' || view.kind === 'project' ? (
        <ProjectsPage view={view} onView={setView} onOpenPaper={openPaper} onAddPapers={addPapersToProject} explaining={explainOpen} onToggleExplain={toggleExplain} onReading={setWorkspacePaper} />
      ) : view.kind === 'junk' ? (
        <JunkView />
      ) : (
        <CollectionView view={view} onOpenPaper={openPaper} onDiscover={addPapers} />
      ))}

      {shownDock && !showWelcome && !onUsage && !onOwnPage ? (
        <div className="dock">
          <div className="dock-tabs" role="tablist" aria-label="Side panel">
            <button
              type="button"
              role="tab"
              aria-selected={shownDock === 'discover'}
              onClick={() => setDock('discover')}
            >
              Discover
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={shownDock === 'notes'}
              onClick={() => setDock('notes')}
            >
              Notes
            </button>
            {draftDock ? (
              <button type="button" role="tab" aria-selected={shownDock === 'draft'} onClick={() => setDock('draft')}>
                Draft
              </button>
            ) : null}
          </div>

          {shownDock === 'draft' ? (
            <DraftDock paperId={reading ?? ''} />
          ) : shownDock === 'discover' ? (
            <Discover
              onClose={closeDock}
              onOpen={openFromDiscover}
              ask={discoverAsk}
              here={view.kind === 'collection' || view.kind === 'project' ? view.id : discoverProject ?? undefined}
              focus={discoverFocus}
            />
          ) : (
            <NotesRail
              key={reading ?? 'every-paper'}
              paperId={reading ?? ''}
              onOpenPaper={openPaper}
              selectedId={selectedHighlightId}
              orphanIds={orphanIds}
              onSelect={setSelectedHighlightId}
              onClose={closeDock}
              onPopOut={popNotesOut}
            />
          )}
        </div>
      ) : null}

      {/* Papers kept on a computer from before: into Drive, in the background, asking nothing. */}
      {!showWelcome ? <MoveToDrive /> : null}
      {notesWindow && !showWelcome ? (
        <NotesWindow
          paperId={reading ?? ''}
          onOpenPaper={openPaper}
          selectedId={selectedHighlightId}
          orphanIds={orphanIds}
          onSelect={setSelectedHighlightId}
          onClose={() => setNotesWindow(false)}
          onDock={dockNotes}
        />
      ) : null}

      {inZen ? (
        <>
          <div className="zen-haze" data-side={hazeSide} aria-hidden="true" />
          <div className="zen-edge" data-side="left" aria-hidden="true" onPointerDown={() => peekIn('left')} />
          <div className="zen-edge" data-side="right" aria-hidden="true" onPointerDown={() => peekIn('right')} />
          <div className="zen-edge" data-side="top" aria-hidden="true" onPointerDown={() => peekIn('top')} />
        </>
      ) : null}

      {shows.dock && !showWelcome ? <RunDock current={openPlayground} onOpen={goToPlayground} /> : null}
      {view.kind === 'paper' && !showWelcome && !onUsage ? <PlaygroundPeek paperId={view.id} enabled={shows.peek} onOpen={goToPlayground} /> : null}
      {switcherOpen ? <RunSwitcher onOpen={goToPlayground} onHome={() => goToPlayground()} onClose={() => setSwitcherOpen(false)} onPeek={view.kind === 'paper' ? peekPlayground : undefined} /> : null}
      {usesGoogle ? <GoogleRenewal clientId={settings.googleClientId.trim()} /> : null}
      {/* A meeting's notes, taken on this computer in the Koios app (src/lib/notetaker.ts): on every page. */}
      {!showWelcome ? <Notetaker onView={(next) => (setUsageOpen(false), setView(next))} /> : null}
      {paletteOpen ? (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onOpenPaper={openPaper}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      ) : null}

      {boardOpen && explained && !showWelcome ? (
        <NotesBoard key={explained.id} paperId={explained.id} title={explained.title} onClose={() => setBoardOpen(false)} />
      ) : null}

      {learnPage && !showWelcome ? (
        <Learn
          key={`${learnPage.trackId}:${learnPage.nodeId}`}
          trackId={learnPage.trackId}
          nodeId={learnPage.nodeId}
          openStudio={learnPage.studio}
          onOpen={(nodeId) => setLearnPage({ trackId: learnPage.trackId, nodeId })}
          onOpenPaper={(node: LearnNode) => {
            const have = papers.find((paper) => (node.paper?.arxivId && paper.arxivId === node.paper.arxivId) || paper.title.toLowerCase() === (node.paper?.title ?? node.title).toLowerCase());
            setLearnPage(null);
            if (have) openPaper(have.id);
            else {
              setView({ kind: 'home' });
              window.dispatchEvent(new CustomEvent('reader:discover', { detail: { query: node.paper?.arxivId ?? node.paper?.title ?? node.title } }));
            }
          }}
          onMap={() => {
            const trackId = learnPage.trackId;
            setLearnPage(null);
            setUsageOpen(false);
            setView({ kind: 'learn', id: trackId });
          }}
          onClose={() => setLearnPage(null)}
        />
      ) : null}

      {explainOpen && explained && !showWelcome ? (
        <Explain
          key={explained.id}
          paperId={explained.id}
          title={explained.title}
          authors={explained.authors}
          published={explained.published}
          screen={readScreen}
          onClose={() => setExplainOpen(false)}
        />
      ) : null}

      {deskOpen && view.kind === 'paper' && !showWelcome ? (
        <Desk
          current={view.id}
          onOpen={(id) => {
            setDeskOpen(false);
            openPaper(id);
          }}
          onClose={() => setDeskOpen(false)}
          onHome={() => {
            setDeskOpen(false);
            setView({ kind: 'home' });
          }}
          onSearch={() => {
            setDeskOpen(false);
            setPaletteOpen(true);
          }}
        />
      ) : null}

      {assistantOpen && !showWelcome ? <Assistant onClose={closeAssistant} screen={readScreen} reading={Boolean(reading)} /> : null}

      {settingsOpen ? <Settings at={settingsAt} onClose={() => (setSettingsOpen(false), setSettingsAt({}))} /> : null}
      {tourOpen && !showWelcome ? <Tour host={tourHost} onClose={() => setTourOpen(false)} /> : null}
      {showcaseOpen && !showWelcome ? <Showcase host={showcaseHost} onClose={() => setShowcaseOpen(false)} /> : null}
    </div>
  );
}

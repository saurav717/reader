#!/usr/bin/env python3
"""Uploads the demo to YouTube as an unlisted video and prints its URL.

One-time setup, in Google Cloud project reader-509409:
  1. APIs & Services → Enable APIs → "YouTube Data API v3" → Enable.
  2. APIs & Services → Credentials → Create credentials → OAuth client ID →
     Desktop app. Download the JSON and save it next to this script as
     client_secret.json. (If the consent screen asks for a test user, add the
     Google account that owns the YouTube channel.)
  3. pip install google-api-python-client google-auth-oauthlib

Then:
  python3 docs/submission/upload-youtube.py demo-video/koios-demo.webm

The first run opens a browser for consent as the channel's account; the token
is kept in youtube-token.json so later runs do not ask again.
"""
import sys
from pathlib import Path

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload

HERE = Path(__file__).resolve().parent
SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
TITLE = "Koios — Google AI Challenge 応募動画"
DESCRIPTION = (
    "Koios: 論文を「探す・読む・理解する・再現する」まで、Gemini と一緒に一つの画面で。\n"
    "https://koios.dev — https://github.com/saurav717/reader\n"
    "Google AI Challenge (Google Japan 25th anniversary) entry, Work & Learning."
)


def credentials() -> Credentials:
    token = HERE / "youtube-token.json"
    creds = Credentials.from_authorized_user_file(token, SCOPES) if token.exists() else None
    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
    if not creds or not creds.valid:
        secret = HERE / "client_secret.json"
        if not secret.exists():
            sys.exit(f"Put the OAuth client's JSON at {secret} first (see the docstring).")
        creds = InstalledAppFlow.from_client_secrets_file(str(secret), SCOPES).run_local_server(port=0)
        token.write_text(creds.to_json())
    return creds


def main() -> None:
    if len(sys.argv) < 2 or not Path(sys.argv[1]).exists():
        sys.exit("usage: upload-youtube.py <video file>")
    video = Path(sys.argv[1])
    youtube = build("youtube", "v3", credentials=credentials())
    body = {
        "snippet": {"title": TITLE, "description": DESCRIPTION, "categoryId": "28"},  # 28 = Science & Technology
        "status": {"privacyStatus": "unlisted", "selfDeclaredMadeForKids": False},
    }
    media = MediaFileUpload(str(video), chunksize=8 * 1024 * 1024, resumable=True)
    request = youtube.videos().insert(part="snippet,status", body=body, media_body=media)
    response = None
    while response is None:
        status, response = request.next_chunk()
        if status:
            print(f"  {int(status.progress() * 100)}%", end="\r", flush=True)
    url = f"https://youtu.be/{response['id']}"
    print(f"\nUploaded (unlisted): {url}")
    print("Paste that URL into the entry form's demo-video field.")


if __name__ == "__main__":
    main()

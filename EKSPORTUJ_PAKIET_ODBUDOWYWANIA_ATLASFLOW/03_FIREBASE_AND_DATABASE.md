# Konfiguracja Firebase i bazy danych

## firebase.json
```json
{
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}

```
## firestore.rules
```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /workspaces/{workspaceId} {
      allow read, write: if true;
      
      match /collections/{docId} { allow read, write: if true; }
      match /places/{docId} { allow read, write: if true; }
      match /notes/{docId} { allow read, write: if true; }
      match /votes/{docId} { allow read, write: if true; }
      match /dayPlans/{docId} { allow read, write: if true; }
      match /trips/{docId} { allow read, write: if true; }
      match /messages/{docId} { allow read, write: if true; }
      match /activityLogs/{docId} { allow read, write: if true; }
      match /presence/{docId} { allow read, write: if true; }
      match /chatGroups/{docId} { allow read, write: if true; }
      match /photos/{docId} { allow read, write: if true; }
      match /calendarEvents/{docId} { allow read, write: if true; }

      match /{document=**} {
        allow read, write: if false;
      }
    }
  }
}

```
## firebase-applet-config.json
```json
{
  "projectId": "gen-lang-client-0100098930",
  "appId": "1:754855987696:web:1110328d1ea0995d8ab535",
  "apiKey": "AIzaSyDnFyXvO_6pH4C2gkFzUsH3GhRDsPkW6nw",
  "authDomain": "gen-lang-client-0100098930.firebaseapp.com",
  "firestoreDatabaseId": "ai-studio-a737b463-81f8-428b-8382-74c77615d37e",
  "storageBucket": "gen-lang-client-0100098930.firebasestorage.app",
  "messagingSenderId": "754855987696",
  "measurementId": ""
}
```

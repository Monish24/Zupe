# Zupe Music Streaming Website

"Zupe" is the perfect place to discover new music and new people simultaneously. This website allows users to listen to millions of songs, create a personalized music profile based on their tastes, and share it with the world. The focus is on connecting users through their music preferences, making it a unique platform for discovering both music and individuals with similar music taste.

## Features

### Music Streaming

- **Millions of Songs:** Explore a vast library of songs across different genres.
- **Custom Playlists:** Create personalized playlists based on your music preferences and listening history.
- **Monthly Playlists:** Receive curated monthly playlists tailored to your music choices.
- **Comments and Interaction:** Comment on songs, share your thoughts, and engage with other users' comments.
- **Lyrics:** Access lyrics for each song.
- **High-Quality Music:** Enjoy high-quality music streaming.

### Personalized User Profile

- **Music Profiles:** Showcase your music taste, profile picture, monthly playlist, and top 3 songs.
- **Activity Feed:** Display comments, recommended users to follow, and playlists on your profile.
- **Privacy Settings:** Choose to make your profile visible to everyone or only to friends.
- **Friend Activity:** See what your friends are currently listening to and vice versa.
- **Playlist Sharing:** Share music playlists with other users privately.

### Other Functions

- **Sign Up and Login:** Users can sign up by entering personal details and personalize their music profile.
- **User Privacy:** Control visibility settings for your profile and activities.
- **Friend Interaction:** Share music, see each other's listening activities.

## Technologies Used

- **Frontend:** Vue.js, TypeScript, CSS
- **Backend:** Node.js
- **Database:** MySQL
- **IDE:** Visual Studio Code

## Getting Started

Zupe has two halves: this website, and the [Zupe server](https://github.com/Monish24/expressserver-zupe). You need [Node.js](https://nodejs.org) 22 or newer.

1. Start the server by following its README. It runs on port 3000.
2. In this folder, run `npm install`, then `npm run dev`.
3. Open http://127.0.0.1:8080.

If the server runs somewhere else, set `ZUPE_SERVER` to its address before `npm run dev`.

To run the tests, use `npx playwright install chromium` once, then `npm test`. They use made-up songs, so they need no server, keys or database.

### What is not built yet

Chat, friends, comments, lyrics, your own playlists and the monthly playlist are plans from the feature list above. The profile page and the monthly playlist card still show placeholders.

## Contribution

Feel free to contribute to the project by opening issues or submitting pull requests.

## Website Implementation

### Home Page
![image](https://github.com/Monish24/Zupe/assets/54630644/fb3bc5dc-7c7c-4605-a261-14dc91a472bc)
![image](https://github.com/Monish24/Zupe/assets/54630644/cf9c1dd8-4afc-43bb-ac91-6f61bb1bb4aa)
![image](https://github.com/Monish24/Zupe/assets/54630644/9ca543d6-9474-4733-910f-6b694fd60de9)
![image](https://github.com/Monish24/Zupe/assets/54630644/d7366317-4e81-44d9-bce1-aea0ce1a6283)
![image](https://github.com/Monish24/Zupe/assets/54630644/1fda7cba-4b5c-4154-857e-f4179aa38fa5)

### Sign-up page
![image](https://github.com/Monish24/Zupe/assets/54630644/8b05ce3e-a19d-4ae8-8c5a-afcb4baf4823)
![image](https://github.com/Monish24/Zupe/assets/54630644/ab1cebe7-0a4e-4568-8ef3-d772f0d4c019)
![image](https://github.com/Monish24/Zupe/assets/54630644/24c6337a-ffbc-4b8a-a934-fc7b1c85bdf9)
![image](https://github.com/Monish24/Zupe/assets/54630644/508be58b-8a6b-4915-927f-bf9f81667bd4)

### Select preferences
![image](https://github.com/Monish24/Zupe/assets/54630644/2f170e9f-7cec-4b55-aa9f-714ad70df739)
![image](https://github.com/Monish24/Zupe/assets/54630644/14fc8df0-96a4-416e-9fe6-ff6bf210bc30)
![image](https://github.com/Monish24/Zupe/assets/54630644/bdc8e580-d315-4e6d-969e-7f5065bd8fd9)
![image](https://github.com/Monish24/Zupe/assets/54630644/6170ee20-1011-496f-b911-dd36ec19f1ad)
![image](https://github.com/Monish24/Zupe/assets/54630644/5e5ee3d0-f5df-4d75-9f83-9f04cfcece67)
![image](https://github.com/Monish24/Zupe/assets/54630644/90538ea0-9826-4edb-ab6b-14cc0033e571)

### Log-in
![image](https://github.com/Monish24/Zupe/assets/54630644/ac00f0e8-3881-4d2f-aabf-5c5dd84382df)
![image](https://github.com/Monish24/Zupe/assets/54630644/7b500385-cd5a-453f-a6e1-7413c2c1824a)

### Dashboard
![image](https://github.com/Monish24/Zupe/assets/54630644/434df827-2fcc-4509-9a02-02eede7ddfd4)
![image](https://github.com/Monish24/Zupe/assets/54630644/3a33d70a-c069-47ee-912d-19a13a2ed916)
![image](https://github.com/Monish24/Zupe/assets/54630644/febab905-1b64-491c-8a9c-60d8fbb677a2)
![image](https://github.com/Monish24/Zupe/assets/54630644/a4acb82c-5329-41ea-8760-0ec6529fbfd9)
![image](https://github.com/Monish24/Zupe/assets/54630644/cdd0e651-eccb-4493-8ef8-a339d24c0049)
![image](https://github.com/Monish24/Zupe/assets/54630644/7652864b-5a58-44e9-9803-ef6267e7af8d)

### Album Display
![image](https://github.com/Monish24/Zupe/assets/54630644/b8b6e199-e5b8-4941-889b-a488fa74f7f2)

### Playlist Display
![image](https://github.com/Monish24/Zupe/assets/54630644/d4aeba5c-cbe4-4fc9-b986-ab5e2540756f)

### Artist Display
![image](https://github.com/Monish24/Zupe/assets/54630644/dc3df853-4319-49bd-ba16-2d1cbefb66ad)

### Sub-options Sidebar
![image](https://github.com/Monish24/Zupe/assets/54630644/f548ece4-f753-424e-bace-dd7ad7febf86)

### Search
![image](https://github.com/Monish24/Zupe/assets/54630644/7863fb60-b839-4593-b871-218792d284f2)
![image](https://github.com/Monish24/Zupe/assets/54630644/fcf5fc75-9a9c-4778-b5de-c0b37d7506b6)

### Library
![image](https://github.com/Monish24/Zupe/assets/54630644/3877ac9f-de9e-464e-a293-3e69b2a4fdc7)
![image](https://github.com/Monish24/Zupe/assets/54630644/2666ad73-4532-44e3-8879-988f66256f57)
![image](https://github.com/Monish24/Zupe/assets/54630644/f501bb1d-5029-45a2-a380-127d16a20ce0)
![image](https://github.com/Monish24/Zupe/assets/54630644/9e5e8e90-cb90-4596-8dcf-0fa4c53d1965)
![image](https://github.com/Monish24/Zupe/assets/54630644/d71bf54f-b5fc-4001-892c-09bca039c163)

### Song player
![image](https://github.com/Monish24/Zupe/assets/54630644/766f0f4f-3540-4037-8cad-e86b801c11c8)
![image](https://github.com/Monish24/Zupe/assets/54630644/9e27525d-ed73-44de-b0e6-8f8347d87408)
![image](https://github.com/Monish24/Zupe/assets/54630644/1db4273f-907d-4a19-8eef-3c170f0e7455)

###
## License

This project is licensed under the [MIT License](LICENSE).

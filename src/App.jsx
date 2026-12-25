
import { useEffect, useRef, useState } from "react";
import {
  Home,
  Search,
  Library,
  Plus,
  Heart,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  ListMusic,
  Music2,
  Clock3,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Mic2,
  X,
  Settings,
  Mail,
  CalendarDays,
  Save,
  Palette,
  Pencil,
} from "lucide-react";

import "./App.css";
import Auth from "./Auth";
import { supabase } from "./lib/supabase";

const tracks = [
  {
    id: 1,
    title: "Midnight Memories",
    artist: "The Dreamers",
    album: "After Hours",
    color: "cover-purple",
    duration: "3:42",
  },
  {
    id: 2,
    title: "Golden Hour",
    artist: "JVKE",
    album: "Golden",
    color: "cover-orange",
    duration: "3:29",
  },
  {
    id: 3,
    title: "Ocean Eyes",
    artist: "Billie Eilish",
    album: "Don't Smile at Me",
    color: "cover-blue",
    duration: "3:20",
  },
  {
    id: 4,
    title: "Night Changes",
    artist: "One Direction",
    album: "FOUR",
    color: "cover-pink",
    duration: "3:46",
  },
  {
    id: 5,
    title: "Starboy",
    artist: "The Weeknd",
    album: "Starboy",
    color: "cover-red",
    duration: "3:50",
  },
  {
    id: 6,
    title: "Dreams",
    artist: "Lost Frequencies",
    album: "Moments",
    color: "cover-green",
    duration: "3:15",
  },
];

const albums = [
  {
    id: 1,
    title: "After Hours",
    artist: "The Dreamers",
    color: "cover-purple",
    description: "A collection of late-night sounds.",
  },
  {
    id: 2,
    title: "Golden",
    artist: "JVKE",
    color: "cover-orange",
    description: "A golden collection of music.",
  },
  {
    id: 3,
    title: "Don't Smile at Me",
    artist: "Billie Eilish",
    color: "cover-blue",
    description: "Music from Don't Smile at Me.",
  },
  {
    id: 4,
    title: "FOUR",
    artist: "One Direction",
    color: "cover-pink",
    description: "A collection from FOUR.",
  },
  {
    id: 5,
    title: "Starboy",
    artist: "The Weeknd",
    color: "cover-red",
    description: "The Starboy collection.",
  },
  {
    id: 6,
    title: "Moments",
    artist: "Lost Frequencies",
    color: "cover-green",
    description: "Music to remember.",
  },
];

const artists = [
  {
    id: 1,
    name: "The Dreamers",
    description: "Explore music by The Dreamers.",
    color: "cover-purple",
  },
  {
    id: 2,
    name: "JVKE",
    description: "Explore music by JVKE.",
    color: "cover-orange",
  },
  {
    id: 3,
    name: "Billie Eilish",
    description: "Explore music by Billie Eilish.",
    color: "cover-blue",
  },
  {
    id: 4,
    name: "One Direction",
    description: "Explore music by One Direction.",
    color: "cover-pink",
  },
  {
    id: 5,
    name: "The Weeknd",
    description: "Explore music by The Weeknd.",
    color: "cover-red",
  },
  {
    id: 6,
    name: "Lost Frequencies",
    description: "Explore music by Lost Frequencies.",
    color: "cover-green",
  },
];

const genres = [
  {
    id: 1,
    name: "Pop",
    description: "Catchy songs and feel-good favourites.",
    color: "cover-pink",
    icon: "♫",
    trackIds: [2, 4],
  },
  {
    id: 2,
    name: "Indie Pop",
    description: "Fresh sounds and dreamy melodies.",
    color: "cover-purple",
    icon: "✦",
    trackIds: [1, 3],
  },
  {
    id: 3,
    name: "Electronic",
    description: "Electronic beats and dance-inspired sounds.",
    color: "cover-green",
    icon: "〰",
    trackIds: [6],
  },
  {
    id: 4,
    name: "Hip-Hop & R&B",
    description: "Rhythm, groove and late-night energy.",
    color: "cover-red",
    icon: "♪",
    trackIds: [5],
  },
  {
    id: 5,
    name: "Chill",
    description: "Slow down with mellow sounds.",
    color: "cover-blue",
    icon: "☾",
    trackIds: [1, 3, 6],
  },
  {
    id: 6,
    name: "All Music",
    description: "Explore every song in NoobMusic.",
    color: "cover-orange",
    icon: "★",
    trackIds: [1, 2, 3, 4, 5, 6],
  },
];

const playlists = [
  {
    title: "Daily Mix",
    subtitle: "Your daily soundtrack",
    color: "cover-purple",
    icon: "✦",
  },
  {
    title: "Chill Vibes",
    subtitle: "Relax and unwind",
    color: "cover-blue",
    icon: "☾",
  },
  {
    title: "Late Night",
    subtitle: "Music after dark",
    color: "cover-pink",
    icon: "♫",
  },
  {
    title: "Top Hits",
    subtitle: "The biggest tracks",
    color: "cover-orange",
    icon: "★",
  },
];

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function App() {
  // Authentication
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Music app state
  const [activeNav, setActiveNav] = useState("Home");
  const [currentTrack, setCurrentTrack] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [audioPlaybackError, setAudioPlaybackError] = useState("");
  const [playbackTime, setPlaybackTime] = useState(0);
  const [playbackDuration, setPlaybackDuration] = useState(0);
  const [search, setSearch] = useState("");
  // YouTube Music
const [youtubeQuery, setYoutubeQuery] = useState("");
const [youtubeResults, setYoutubeResults] = useState([]);
const [youtubeLoading, setYoutubeLoading] = useState(false);
const [youtubeError, setYoutubeError] = useState("");
const [selectedYoutubeVideo, setSelectedYoutubeVideo] = useState(null);
  const [searchFilter, setSearchFilter] = useState("All");
  const [playQueue, setPlayQueue] = useState([]);
  const [shuffleEnabled, setShuffleEnabled] = useState(false);
  const [repeatMode, setRepeatMode] = useState("off"); // off, all, one

  // Profile settings
  const [profileName, setProfileName] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");

  // Liked songs state
  const [likedSongs, setLikedSongs] = useState([]);
  const [likedLoading, setLikedLoading] = useState(false);
  const [likedError, setLikedError] = useState("");
  // Recently played state
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [recentlyPlayedLoading, setRecentlyPlayedLoading] = useState(false);
  const [recentlyPlayedError, setRecentlyPlayedError] = useState("");
  const [clearingHistory, setClearingHistory] = useState(false);


  // Playlists state
  const [userPlaylists, setUserPlaylists] = useState([]);
  const [playlistsLoading, setPlaylistsLoading] = useState(false);
  const [playlistSongs, setPlaylistSongs] = useState([]);
  const [playlistSongsLoading, setPlaylistSongsLoading] = useState(false);
  const [playlistName, setPlaylistName] = useState("");
  const [playlistError, setPlaylistError] = useState("");
  const [playlistSuccess, setPlaylistSuccess] = useState("");
  const [addingTrackId, setAddingTrackId] = useState(null);
  const [addTrackMessage, setAddTrackMessage] = useState("");
  const [renamePlaylistName, setRenamePlaylistName] = useState("");
  const [playlistActionLoading, setPlaylistActionLoading] = useState(false);
  const [playlistActionMessage, setPlaylistActionMessage] = useState("");
  const [playlistDescription, setPlaylistDescription] = useState("");
  const [playlistCoverColor, setPlaylistCoverColor] = useState("cover-purple");
  const [savingPlaylistDetails, setSavingPlaylistDetails] = useState(false);
  const [uploadingPlaylistCover, setUploadingPlaylistCover] = useState(false);
  const [playlistCoverPreview, setPlaylistCoverPreview] = useState("");
  const [coverUploadMessage, setCoverUploadMessage] = useState("");

  // Personal audio library
  const [userTracks, setUserTracks] = useState([]);
  const [userTracksLoading, setUserTracksLoading] = useState(false);
  const [audioSortOrder, setAudioSortOrder] = useState("newest");
  const [uploadedSongSearch, setUploadedSongSearch] = useState("");
  const [audioFile, setAudioFile] = useState(null);
  const [audioTitle, setAudioTitle] = useState("");
  const [audioArtist, setAudioArtist] = useState("");
  const [audioAlbum, setAudioAlbum] = useState("");
  const [audioUploadMessage, setAudioUploadMessage] = useState("");
  const [uploadingAudio, setUploadingAudio] = useState(false);
  const [audioInputKey, setAudioInputKey] = useState(0);
  const [editingTrackId, setEditingTrackId] = useState(null);
  const [editTrackTitle, setEditTrackTitle] = useState("");
  const [editTrackArtist, setEditTrackArtist] = useState("");
  const [editTrackAlbum, setEditTrackAlbum] = useState("");
  const [savingTrackEdit, setSavingTrackEdit] = useState(false);

  const playlistCoverColors = [
    "cover-purple", "cover-blue", "cover-pink",
    "cover-orange", "cover-green", "cover-red",
  ];


  // Search YouTube through our Supabase Edge Function
  async function searchYouTube() {
    const query = youtubeQuery.trim();

    if (!query) {
      setYoutubeError("Please enter a song or artist name.");
      return;
    }

    setYoutubeLoading(true);
    setYoutubeError("");
    setYoutubeResults([]);
    setSelectedYoutubeVideo(null);

    try {
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError) throw sessionError;

      const accessToken = sessionData?.session?.access_token;

      if (!accessToken) {
        throw new Error("Please sign in again and try.");
      }

      const url =
        `${supabase.supabaseUrl}/functions/v1/youtube-search` +
        `?q=${encodeURIComponent(query)}&maxResults=10`;

      const response = await fetch(url, {
        method: "GET",
        headers: {
          apikey: supabase.supabaseKey,
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "YouTube search failed.");
      }

      const results = data.items || data.data?.items || [];
      setYoutubeResults(results);

      if (results.length === 0) {
        setYoutubeError("No videos found. Try another search.");
      }
    } catch (error) {
      console.error("YouTube search error:", error);
      setYoutubeError(error.message || "Something went wrong.");
    } finally {
      setYoutubeLoading(false);
    }
  }


  // Keep playlist customization fields in sync with the selected playlist
  useEffect(() => {
    const selected = userPlaylists.find((playlist) => playlist.name === activeNav);
    setPlaylistDescription(selected?.description || "");
    setPlaylistCoverColor(selected?.cover_color || "cover-purple");
    setPlaylistCoverPreview(
      selected?.cover_image_path
        ? supabase.storage.from("playlist-covers").getPublicUrl(selected.cover_image_path).data.publicUrl
        : ""
    );
    setCoverUploadMessage("");
    setPlaylistActionMessage("");
  }, [activeNav, userPlaylists]);

  // Release temporary local preview URLs when they are replaced.
  useEffect(() => {
    return () => {
      if (playlistCoverPreview.startsWith("blob:")) {
        URL.revokeObjectURL(playlistCoverPreview);
      }
    };
  }, [playlistCoverPreview]);

  // Check authentication
  useEffect(() => {
    let mounted = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Session error:", error.message);
      }

      setSession(data?.session ?? null);
      setAuthLoading(false);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (mounted) {
        setSession(newSession);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Keep the profile form in sync with the signed-in account
  useEffect(() => {
    setProfileName(session?.user?.user_metadata?.full_name || "");
    setProfileMessage("");
  }, [session?.user?.id]);

  // Load liked songs from Supabase
  useEffect(() => {
    let mounted = true;

    async function loadLikedSongs() {
      if (!session?.user?.id) {
        setLikedSongs([]);
        return;
      }

      setLikedLoading(true);
      setLikedError("");

      const { data, error } = await supabase
        .from("liked_songs")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (error) {
        console.error("Load liked songs error:", error.message);
        setLikedError("Could not load your liked songs.");
      } else {
        setLikedSongs(data || []);
      }

      setLikedLoading(false);
    }

    loadLikedSongs();

    return () => {
      mounted = false;
    };
  }, [session?.user?.id]);


  // Load recently played songs from Supabase
  useEffect(() => {
    let mounted = true;

    async function loadRecentlyPlayed() {
      if (!session?.user?.id) {
        setRecentlyPlayed([]);
        return;
      }

      setRecentlyPlayedLoading(true);
      setRecentlyPlayedError("");

      const { data, error } = await supabase
        .from("recently_played")
        .select("*")
        .eq("user_id", session.user.id)
        .order("played_at", { ascending: false })
        .limit(50);

      if (!mounted) return;

      if (error) {
        console.error("Load recently played error:", error.message);
        setRecentlyPlayedError("Could not load recently played songs.");
      } else {
        setRecentlyPlayed(data || []);
      }

      setRecentlyPlayedLoading(false);
    }

    loadRecentlyPlayed();

    return () => {
      mounted = false;
    };
  }, [session?.user?.id]);


  // Check whether a track is liked
  function isLiked(track) {
    return likedSongs.some(
      (song) => song.track_id === String(track.id)
    );
  }

    // Load user's playlists from Supabase
  useEffect(() => {
    let mounted = true;

    async function loadPlaylists() {
      if (!session?.user?.id) {
        setUserPlaylists([]);
        return;
      }

      setPlaylistsLoading(true);
      setPlaylistError("");

      const { data, error } = await supabase
        .from("playlists")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (error) {
        console.error("Load playlists error:", error.message);
        setPlaylistError("Could not load your playlists.");
      } else {
        setUserPlaylists(data || []);
      }

      setPlaylistsLoading(false);
    }

    loadPlaylists();

    return () => {
      mounted = false;
    };
  }, [session?.user?.id]);

  // Load the signed-in user's uploaded audio tracks
  useEffect(() => {
    let mounted = true;

    async function loadUserTracks() {
      if (!session?.user?.id) {
        setUserTracks([]);
        return;
      }

      setUserTracksLoading(true);

      const { data, error } = await supabase
        .from("user_tracks")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (error) {
        console.error("Load uploaded tracks error:", error.message);
        setAudioUploadMessage("Could not load your uploaded music.");
      } else {
        setUserTracks(data || []);
      }

      setUserTracksLoading(false);
    }

    loadUserTracks();

    return () => {
      mounted = false;
    };
  }, [session?.user?.id]);

  // Keep the HTML audio element in sync with the player controls.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error("Audio playback error:", error);
        setIsPlaying(false);
        setAudioPlaybackError("Your browser couldn't play this file. Check its audio format and try again.");
      });
    } else {
      audio.pause();
    }
  }, [audioUrl, isPlaying]);

  // Add or remove a liked song
  async function toggleLike(track) {
    if (!session?.user?.id) return;

    setLikedError("");

    const alreadyLiked = isLiked(track);
    const userId = session.user.id;
    const trackId = String(track.id);

    if (alreadyLiked) {
      const previousSongs = likedSongs;

      setLikedSongs((current) =>
        current.filter((song) => song.track_id !== trackId)
      );

      const { error } = await supabase
        .from("liked_songs")
        .delete()
        .eq("user_id", userId)
        .eq("track_id", trackId);

      if (error) {
        console.error("Remove liked song error:", error.message);
        setLikedSongs(previousSongs);
        setLikedError("Could not remove this song. Please try again.");
      }
    } else {
      const newSong = {
        user_id: userId,
        track_id: trackId,
        title: track.title,
        artist: track.artist,
        album: track.album,
        cover_color: track.color,
        duration: track.duration,
      };

      setLikedSongs((current) => [
        newSong,
        ...current,
      ]);

      const { data, error } = await supabase
        .from("liked_songs")
        .insert(newSong)
        .select()
        .single();

      if (error) {
        console.error("Save liked song error:", error.message);
        setLikedSongs((current) =>
          current.filter((song) => song.track_id !== trackId)
        );
        setLikedError("Could not save this song. Please try again.");
      } else if (data) {
        setLikedSongs((current) =>
          current.map((song) =>
            song.track_id === trackId ? data : song
          )
        );
      }
    }
  }

    // Load songs from the selected playlist
  useEffect(() => {
    let mounted = true;

    async function loadPlaylistSongs() {
      const selected = userPlaylists.find(
        (playlist) => playlist.name === activeNav
      );

      if (!session?.user?.id || !selected) {
        setPlaylistSongs([]);
        return;
      }

      setPlaylistSongsLoading(true);

      const { data, error } = await supabase
        .from("playlist_songs")
        .select("*")
        .eq("playlist_id", selected.id)
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (error) {
        console.error("Load playlist songs error:", error.message);
      } else {
        setPlaylistSongs(data || []);
      }

      setPlaylistSongsLoading(false);
    }

    loadPlaylistSongs();

    return () => {
      mounted = false;
    };
  }, [session?.user?.id, activeNav, userPlaylists]);

    // Create a new playlist
  async function createPlaylist(event) {
    event.preventDefault();

    const name = playlistName.trim();

    if (!name) {
      setPlaylistError("Please enter a playlist name.");
      return;
    }

    if (!session?.user?.id) return;

    setPlaylistError("");
    setPlaylistSuccess("");

    const { data, error } = await supabase
      .from("playlists")
      .insert({
        user_id: session.user.id,
        name,
        description: "",
        cover_color: playlistCoverColor,
      })
      .select()
      .single();

    if (error) {
      console.error("Create playlist error:", error.message);
      setPlaylistError("Could not create playlist. Please try again.");
      return;
    }

    setUserPlaylists((current) => [data, ...current]);
    setPlaylistName("");
    setPlaylistCoverColor("cover-purple");
    setPlaylistSuccess(`Playlist "${data.name}" created successfully!`);
    setActiveNav(data.name);
  }

  // Add a song to a playlist
  async function addToPlaylist(track, playlist) {
    if (!session?.user?.id || !playlist?.id) return;

    setAddingTrackId(track.id);
    setAddTrackMessage("");

    const newSong = {
      playlist_id: playlist.id,
      user_id: session.user.id,
      track_id: String(track.id),
      title: track.title,
      artist: track.artist,
      album: track.album,
      cover_color: track.color,
      duration: track.duration,
    };

       const { data, error } = await supabase
        .from("playlist_songs")
        .insert(newSong)
        .select()
        .single();

    if (error) {
      console.error("Add to playlist error:", error.message);

      setAddTrackMessage(
        error.code === "23505"
          ? "This song is already in that playlist."
          : "Could not add this song. Please try again."
      );
    } else {
      setAddTrackMessage(`Added "${track.title}" to ${playlist.name}!`);

      if (selectedPlaylist?.id === playlist.id) {
        setPlaylistSongs((current) => [
          data,
          ...current,
        ]);
      }
    }

    setAddingTrackId(null);
  }

  // Add a YouTube video to a playlist
  async function addYoutubeToPlaylist(video, playlist) {
    const youtubeTrack = {
      id: `youtube-${video.id.videoId}`,
      title: video.snippet.title,
      artist: video.snippet.channelTitle,
      album: "YouTube",
      color: "cover-purple",
      duration: "",
    };

    await addToPlaylist(youtubeTrack, playlist);
  }


     // Remove a song from a playlist
  async function removeFromPlaylist(song) {
    if (!session?.user?.id || !selectedPlaylist?.id) return;

    const previousSongs = playlistSongs;

    setPlaylistSongs((current) =>
      current.filter((item) => item.id !== song.id)
    );

    const { error } = await supabase
      .from("playlist_songs")
      .delete()
      .eq("id", song.id)
      .eq("playlist_id", selectedPlaylist.id)
      .eq("user_id", session.user.id);

    if (error) {
      console.error("Remove playlist song error:", error.message);
      setPlaylistSongs(previousSongs);
      setAddTrackMessage("Could not remove this song. Please try again.");
    } else {
      setAddTrackMessage(`Removed "${song.title}" from ${selectedPlaylist.name}.`);
    }
  }

  // Rename a playlist
async function renamePlaylist() {
  if (!selectedPlaylist || !session?.user?.id) return;

  const newName = renamePlaylistName.trim();

  if (!newName) {
    setPlaylistActionMessage("Please enter a playlist name.");
    return;
  }

  if (newName === selectedPlaylist.name) {
    setPlaylistActionMessage("This is already the playlist name.");
    return;
  }

  setPlaylistActionLoading(true);
  setPlaylistActionMessage("");

  const { data, error } = await supabase
    .from("playlists")
    .update({ name: newName })
    .eq("id", selectedPlaylist.id)
    .eq("user_id", session.user.id)
    .select()
    .single();

  if (error) {
    console.error("Rename playlist error:", error.message);
    setPlaylistActionMessage("Could not rename playlist. Please try again.");
  } else {
    setUserPlaylists((current) =>
      current.map((playlist) =>
        playlist.id === selectedPlaylist.id ? data : playlist
      )
    );

    setActiveNav(data.name);
    setRenamePlaylistName("");
    setPlaylistActionMessage("Playlist renamed successfully!");
  }

  setPlaylistActionLoading(false);
}

// Save playlist description and cover colour
async function savePlaylistDetails() {
  if (!selectedPlaylist || !session?.user?.id) return;

  setSavingPlaylistDetails(true);
  setPlaylistActionMessage("");

  const { data, error } = await supabase
    .from("playlists")
    .update({
      description: playlistDescription.trim(),
      cover_color: playlistCoverColor,
    })
    .eq("id", selectedPlaylist.id)
    .eq("user_id", session.user.id)
    .select()
    .single();

  if (error) {
    console.error("Save playlist details error:", error.message);
    setPlaylistActionMessage("Could not save playlist customization. Please try again.");
  } else {
    setUserPlaylists((current) => current.map((playlist) =>
      playlist.id === selectedPlaylist.id ? data : playlist
    ));
    setPlaylistActionMessage("Playlist customization saved!");
  }

  setSavingPlaylistDetails(false);
}

// Upload or replace the selected playlist's cover image.
async function uploadPlaylistCover(event) {
  const file = event.target.files?.[0];
  event.target.value = "";

  if (!file || !selectedPlaylist || !session?.user?.id) return;

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    setCoverUploadMessage("Choose a JPG, PNG, or WebP image.");
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    setCoverUploadMessage("Image must be 5 MB or smaller.");
    return;
  }

  const localPreview = URL.createObjectURL(file);
  setPlaylistCoverPreview(localPreview);
  setUploadingPlaylistCover(true);
  setCoverUploadMessage("Uploading cover image...");

  const extension = file.type === "image/jpeg" ? "jpg" : file.type.split("/")[1];
  const path = `${session.user.id}/${selectedPlaylist.id}/cover-${Date.now()}.${extension}`;
  const oldPath = selectedPlaylist.cover_image_path;

  const { error: uploadError } = await supabase.storage
    .from("playlist-covers")
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (uploadError) {
    console.error("Playlist cover upload error:", uploadError.message);
    setPlaylistCoverPreview(oldPath
      ? supabase.storage.from("playlist-covers").getPublicUrl(oldPath).data.publicUrl
      : "");
    setCoverUploadMessage("Could not upload the image. Please try again.");
    setUploadingPlaylistCover(false);
    return;
  }

  const { data, error } = await supabase
    .from("playlists")
    .update({ cover_image_path: path })
    .eq("id", selectedPlaylist.id)
    .eq("user_id", session.user.id)
    .select()
    .single();

  if (error) {
    console.error("Save playlist cover error:", error.message);
    await supabase.storage.from("playlist-covers").remove([path]);
    setPlaylistCoverPreview(oldPath
      ? supabase.storage.from("playlist-covers").getPublicUrl(oldPath).data.publicUrl
      : "");
    setCoverUploadMessage("Image uploaded, but could not save it to the playlist.");
  } else {
    setUserPlaylists((current) => current.map((playlist) =>
      playlist.id === selectedPlaylist.id ? data : playlist
    ));
    setPlaylistCoverPreview(
      supabase.storage.from("playlist-covers").getPublicUrl(path).data.publicUrl
    );
    setCoverUploadMessage("Playlist cover updated successfully!");
    if (oldPath) {
      const { error: removeError } = await supabase.storage
        .from("playlist-covers")
        .remove([oldPath]);
      if (removeError) console.warn("Old playlist cover cleanup failed:", removeError.message);
    }
  }

  setUploadingPlaylistCover(false);
}

// Remove the selected playlist's uploaded cover image.
async function removePlaylistCover() {
  if (!selectedPlaylist?.cover_image_path || !session?.user?.id) return;

  setUploadingPlaylistCover(true);
  setCoverUploadMessage("");
  const oldPath = selectedPlaylist.cover_image_path;

  const { data, error } = await supabase
    .from("playlists")
    .update({ cover_image_path: "" })
    .eq("id", selectedPlaylist.id)
    .eq("user_id", session.user.id)
    .select()
    .single();

  if (error) {
    console.error("Remove playlist cover error:", error.message);
    setCoverUploadMessage("Could not remove the cover. Please try again.");
  } else {
    setUserPlaylists((current) => current.map((playlist) =>
      playlist.id === selectedPlaylist.id ? data : playlist
    ));
    setPlaylistCoverPreview("");
    const { error: removeError } = await supabase.storage
      .from("playlist-covers")
      .remove([oldPath]);
    if (removeError) console.warn("Playlist cover file cleanup failed:", removeError.message);
    setCoverUploadMessage("Custom cover removed. Your colour cover is back.");
  }

  setUploadingPlaylistCover(false);
}

// Delete a playlist
async function deletePlaylist() {
  if (!selectedPlaylist || !session?.user?.id) return;

  const confirmed = window.confirm(
    `Are you sure you want to delete "${selectedPlaylist.name}" and all its songs?`
  );

  if (!confirmed) return;

  setPlaylistActionLoading(true);
  setPlaylistActionMessage("");

  const { error } = await supabase
    .from("playlists")
    .delete()
    .eq("id", selectedPlaylist.id)
    .eq("user_id", session.user.id);

  if (error) {
    console.error("Delete playlist error:", error.message);
    setPlaylistActionMessage("Could not delete playlist. Please try again.");
  } else {
    setUserPlaylists((current) =>
      current.filter((playlist) => playlist.id !== selectedPlaylist.id)
    );

    setPlaylistSongs([]);
    setActiveNav("Home");
    setRenamePlaylistName("");
    setPlaylistActionMessage("");
  }

  setPlaylistActionLoading(false);
}

  // Upload a personal audio file to the private user-audio bucket
  async function uploadUserTrack(event) {
    event.preventDefault();

    if (!session?.user?.id) return;

    const cleanTitle = audioTitle.trim();
    const cleanArtist = audioArtist.trim();

    if (!audioFile) {
      setAudioUploadMessage("Choose an audio file before uploading.");
      return;
    }

    if (!cleanTitle || !cleanArtist) {
      setAudioUploadMessage("Enter both the song title and artist.");
      return;
    }

    const extension = audioFile.name.split(".").pop()?.toLowerCase() || "";
    const allowedExtensions = ["mp3", "wav", "m4a", "aac", "ogg", "oga", "flac"];
    const allowedMimeTypes = [
      "audio/mpeg",
      "audio/mp3",
      "audio/wav",
      "audio/x-wav",
      "audio/mp4",
      "audio/x-m4a",
      "audio/aac",
      "audio/ogg",
      "audio/flac",
      "audio/x-flac",
    ];

    if (
      !allowedExtensions.includes(extension) ||
      (audioFile.type && !allowedMimeTypes.includes(audioFile.type))
    ) {
      setAudioUploadMessage("Use an MP3, WAV, M4A, AAC, OGG, or FLAC audio file.");
      return;
    }

    const maxAudioSize = 50 * 1024 * 1024;
    if (audioFile.size > maxAudioSize) {
      setAudioUploadMessage("The audio file must be 50 MB or smaller.");
      return;
    }

    setUploadingAudio(true);
    setAudioUploadMessage("Uploading your audio...");

    const safeFileName = audioFile.name
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .replace(/-+/g, "-");
    const audioPath = `${session.user.id}/${crypto.randomUUID()}-${safeFileName}`;

    const { error: storageError } = await supabase.storage
      .from("user-audio")
      .upload(audioPath, audioFile, {
        cacheControl: "3600",
        upsert: false,
        contentType: audioFile.type || undefined,
      });

    if (storageError) {
      console.error("Audio upload error:", storageError.message);
      setAudioUploadMessage(
        "Could not upload this audio file. Check the bucket size limit and storage policies, then try again."
      );
      setUploadingAudio(false);
      return;
    }

    const { data, error: databaseError } = await supabase
      .from("user_tracks")
      .insert({
        user_id: session.user.id,
        title: cleanTitle,
        artist: cleanArtist,
        album: audioAlbum.trim(),
        duration: 0,
        audio_path: audioPath,
        mime_type: audioFile.type || null,
        file_size: audioFile.size,
      })
      .select()
      .single();

    if (databaseError) {
      console.error("Save uploaded track details error:", databaseError.message);
      await supabase.storage.from("user-audio").remove([audioPath]);
      setAudioUploadMessage("The file uploaded, but its song details could not be saved. Please try again.");
    } else {
      setUserTracks((current) => [data, ...current]);
      setAudioTitle("");
      setAudioArtist("");
      setAudioAlbum("");
      setAudioFile(null);
      setAudioInputKey((current) => current + 1);
      setAudioUploadMessage("Your song was uploaded successfully!");
    }

    setUploadingAudio(false);
  }

  // Open the editor for an uploaded song
  function startEditingUserTrack(track) {
    setEditingTrackId(track.id);
    setEditTrackTitle(track.title || "");
    setEditTrackArtist(track.artist || "");
    setEditTrackAlbum(track.album || "");
    setAudioUploadMessage("");
  }

  // Save edited song details without uploading the audio file again
  async function saveUserTrackDetails(event) {
    event.preventDefault();
    if (!session?.user?.id || !editingTrackId || savingTrackEdit) return;

    const cleanTitle = editTrackTitle.trim();
    const cleanArtist = editTrackArtist.trim();
    if (!cleanTitle || !cleanArtist) {
      setAudioUploadMessage("Please enter both a song title and artist name.");
      return;
    }

    setSavingTrackEdit(true);
    setAudioUploadMessage("");

    const { data, error } = await supabase
      .from("user_tracks")
      .update({
        title: cleanTitle,
        artist: cleanArtist,
        album: editTrackAlbum.trim(),
      })
      .eq("id", editingTrackId)
      .eq("user_id", session.user.id)
      .select()
      .single();

    if (error) {
      console.error("Update uploaded song details error:", error.message);
      setAudioUploadMessage("Could not save these song details. Please try again.");
    } else {
      setUserTracks((current) =>
        current.map((track) => track.id === editingTrackId ? data : track)
      );
      if (currentTrack.id === editingTrackId) {
        setCurrentTrack((current) => ({ ...current, ...data }));
      }
      setEditingTrackId(null);
      setAudioUploadMessage(`Updated "${cleanTitle}" successfully.`);
    }

    setSavingTrackEdit(false);
  }

  function cancelEditingUserTrack() {
    setEditingTrackId(null);
    setEditTrackTitle("");
    setEditTrackArtist("");
    setEditTrackAlbum("");
  }

  // Delete an uploaded song and its private audio file
  
async function deleteUserTrack(track) {
  if (!session?.user?.id) return;

  const confirmed = window.confirm(
    `Are you sure you want to permanently delete "${track.title}"?`
  );

  if (!confirmed) return;

  setAudioUploadMessage("Deleting song...");

  // First, delete the audio file from Supabase Storage
  const { error: storageError } = await supabase.storage
    .from("user-audio")
    .remove([track.audio_path]);

  if (storageError) {
    console.error("Audio deletion error:", storageError.message);
    setAudioUploadMessage(
      "Could not delete the audio file. Your song has been kept."
    );
    return;
  }

  // Then delete the song record from the database
  const { error: databaseError } = await supabase
    .from("user_tracks")
    .delete()
    .eq("id", track.id)
    .eq("user_id", session.user.id);

  if (databaseError) {
    console.error("Database deletion error:", databaseError.message);
    setAudioUploadMessage(
      "Audio file deleted, but the song record could not be removed."
    );
    return;
  }

  // Update the app immediately
  setUserTracks((current) =>
    current.filter((item) => item.id !== track.id)
  );

  // Stop playback if this was the currently playing song
  if (currentTrack.id === track.id && currentTrack.audio_path) {
    setIsPlaying(false);
    setAudioUrl("");
    setCurrentTrack(tracks[0]);
    setPlaybackTime(0);
    setPlaybackDuration(0);
  }

  setAudioUploadMessage(`"${track.title}" was deleted successfully.`);
}


  // Loading screen
  if (authLoading) {
    return (
      <div className="auth-page">
        Loading NoobMusic...
      </div>
    );
  }

  // Login/signup screen
  if (!session) {
    return <Auth />;
  }

  // Sort uploaded songs without changing the original userTracks array.
  const sortedUserTracks = [...userTracks].sort((a, b) => {
    if (audioSortOrder === "title") {
      return (a.title || "").localeCompare(b.title || "", undefined, { sensitivity: "base" });
    }

    if (audioSortOrder === "artist") {
      return (a.artist || "").localeCompare(b.artist || "", undefined, { sensitivity: "base" });
    }

    if (audioSortOrder === "largest") {
      return (b.file_size || 0) - (a.file_size || 0);
    }

    const aDate = new Date(a.created_at || 0).getTime();
    const bDate = new Date(b.created_at || 0).getTime();

    return audioSortOrder === "oldest" ? aDate - bDate : bDate - aDate;
  });

    const filteredUserTracks = sortedUserTracks.filter((track) => {
    const search = uploadedSongSearch.trim().toLowerCase();

    return (
      (track.title || "").toLowerCase().includes(search) ||
      (track.artist || "").toLowerCase().includes(search)
    );
  });


  // Search tracks
  const searchedTracks = tracks.filter((track) =>
    `${track.title} ${track.artist}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Show liked songs when Liked Songs is selected
    const selectedPlaylist = userPlaylists.find(
    (playlist) => playlist.name === activeNav
  );
        // Find the selected album
      const selectedAlbum = albums.find(
        (album) => activeNav === `Album: ${album.title}`
      );

      // Get songs belonging to the selected album
      const selectedAlbumTracks = selectedAlbum
        ? tracks.filter(
            (track) => track.album === selectedAlbum.title
          )
        : [];

  // Find the selected artist
  const selectedArtist = artists.find(
    (artist) => activeNav === `Artist: ${artist.name}`
  );

  // Get songs and albums belonging to the selected artist
  const selectedArtistTracks = selectedArtist
    ? tracks.filter((track) => track.artist === selectedArtist.name)
    : [];

  const selectedArtistAlbums = selectedArtist
    ? albums.filter((album) => album.artist === selectedArtist.name)
    : [];

  // Find the selected genre and its songs
  const selectedGenre = genres.find(
    (genre) => activeNav === `Genre: ${genre.name}`
  );

  const selectedGenreTracks = selectedGenre
    ? tracks.filter((track) => selectedGenre.trackIds.includes(track.id))
    : [];

  const displayedTracks =
    activeNav === "Liked Songs"
      ? tracks.filter((track) => isLiked(track))
      : searchedTracks;

  // Advanced search results across songs, artists, albums and playlists
  const searchTerm = search.trim().toLowerCase();
  const searchSongs = tracks.filter((track) =>
    `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(searchTerm)
  );
  const searchArtists = artists.filter((artist) =>
    artist.name.toLowerCase().includes(searchTerm)
  );
  const searchAlbums = albums.filter((album) =>
    `${album.title} ${album.artist}`.toLowerCase().includes(searchTerm)
  );
  const searchPlaylists = userPlaylists.filter((playlist) =>
    playlist.name.toLowerCase().includes(searchTerm)
  );


  // Save a song to recently played
  async function recordTrackPlay(track) {
    if (!session?.user?.id) return;

    const newPlay = {
      user_id: session.user.id,
      track_id: String(track.id),
      title: track.title,
      artist: track.artist,
      album: track.album,
      cover_color: track.color,
      duration: track.duration,
    };

    const { data, error } = await supabase
      .from("recently_played")
      .insert(newPlay)
      .select()
      .single();

    if (error) {
      console.error("Save recently played error:", error.message);
      setRecentlyPlayedError("Could not save listening history.");
      return;
    }

    setRecentlyPlayed((current) =>
      [data, ...current].slice(0, 50)
    );
  }


  // Clear recently played history
  async function clearRecentlyPlayed() {
    if (!session?.user?.id || clearingHistory) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your entire listening history?"
    );

    if (!confirmed) return;

    setClearingHistory(true);
    setRecentlyPlayedError("");

    const { error } = await supabase
      .from("recently_played")
      .delete()
      .eq("user_id", session.user.id);

    if (error) {
      console.error("Clear history error:", error.message);
      setRecentlyPlayedError(
        "Could not clear listening history. Please try again."
      );
    } else {
      setRecentlyPlayed([]);
    }

    setClearingHistory(false);
  }


  // Play selected track. Uploaded files use short-lived signed URLs
  // so the private user-audio bucket never needs to be made public.
  async function playTrack(track) {
    setAudioPlaybackError("");
    setPlaybackTime(0);
    setPlaybackDuration(0);
    setCurrentTrack(track);

    if (track.audio_path) {
      const { data, error } = await supabase.storage
        .from("user-audio")
        .createSignedUrl(track.audio_path, 60 * 60);

      if (error || !data?.signedUrl) {
        console.error("Create audio playback URL error:", error?.message);
        setAudioUrl("");
        setIsPlaying(false);
        setAudioPlaybackError("Could not open this audio file. Please try again.");
        return;
      }

      setAudioUrl(data.signedUrl);
      setIsPlaying(true);
      recordTrackPlay(track);
      return;
    }

    // The built-in sample tracks currently contain metadata only.
    setAudioUrl("");
    setIsPlaying(false);
    setAudioPlaybackError("This sample track has no audio file yet. Try one of your uploaded songs.");
    recordTrackPlay(track);
  }

  // Add a song to the upcoming queue
  function addToQueue(track) {
    setPlayQueue((current) => [...current, track]);
  }

  // Remove a song from the queue
  function removeFromQueue(indexToRemove) {
    setPlayQueue((current) =>
      current.filter((_, index) => index !== indexToRemove)
    );
  }

  // Play a selected queued song
  function playQueuedTrack(track, index) {
    removeFromQueue(index);
    playTrack(track);
  }

  // Shuffle and repeat controls
  function toggleRepeatMode() {
    setRepeatMode((current) => {
      if (current === "off") return "all";
      if (current === "all") return "one";
      return "off";
    });
  }

  // Next track: repeat, shuffled queue, normal queue, or library order
  function nextTrack() {
    if (repeatMode === "one") {
      playTrack(currentTrack);
      return;
    }

    if (playQueue.length > 0) {
      const nextIndex = shuffleEnabled
        ? Math.floor(Math.random() * playQueue.length)
        : 0;
      const nextQueuedTrack = playQueue[nextIndex];
      setPlayQueue((current) => current.filter((_, index) => index !== nextIndex));
      playTrack(nextQueuedTrack);
      return;
    }

    const index = tracks.findIndex(
      (track) => track.id === currentTrack.id
    );

    if (shuffleEnabled) {
      const otherTracks = tracks.filter((track) => track.id !== currentTrack.id);
      const randomTrack = otherTracks[Math.floor(Math.random() * otherTracks.length)];
      if (randomTrack) {
        playTrack(randomTrack);
      }
      return;
    }

    if (index === tracks.length - 1 && repeatMode !== "all") {
      setIsPlaying(false);
      return;
    }

    playTrack(tracks[(index + 1) % tracks.length]);
  }

  // Previous track (Repeat One keeps the current selection)
  function previousTrack() {
    if (repeatMode === "one") {
      playTrack(currentTrack);
      return;
    }

    const index = tracks.findIndex(
      (track) => track.id === currentTrack.id
    );
    const previousIndex = index <= 0
      ? (repeatMode === "all" ? tracks.length - 1 : 0)
      : index - 1;

    playTrack(tracks[previousIndex]);
  }

  // Save profile name to Supabase Auth user metadata
  async function saveProfile() {
    const cleanName = profileName.trim();

    if (!cleanName) {
      setProfileMessage("Please enter your display name.");
      return;
    }

    if (cleanName.length > 40) {
      setProfileMessage("Your display name must be 40 characters or fewer.");
      return;
    }

    setSavingProfile(true);
    setProfileMessage("");

    const { data, error } = await supabase.auth.updateUser({
      data: { full_name: cleanName },
    });

    if (error) {
      console.error("Update profile error:", error.message);
      setProfileMessage("Could not save your profile. Please try again.");
    } else {
      setProfileName(data.user?.user_metadata?.full_name || cleanName);
      setProfileMessage("Your profile has been updated.");
    }

    setSavingProfile(false);
  }

  // Sign out
  async function handleSignOut() {
    setIsPlaying(false);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Sign out error:", error.message);
    }
  }

  return (
    <div className="app-shell">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <Music2 size={23} />
          </div>

          <span>
            Noob<span className="brand-accent">Music</span>
          </span>
        </div>

        {/* Main navigation */}
        <div className="sidebar-section">
          <p className="sidebar-label">MENU</p>

          {[
            { name: "Home", icon: Home },
            { name: "Search", icon: Search },
            { name: "YouTube Music", icon: Music2 },
            { name: "Browse All", icon: Music2 },
            { name: "Your Library", icon: Library },
          ].map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${
                activeNav === name ? "active" : ""
              }`}
              onClick={() => setActiveNav(name)}
            >
              <Icon size={19} />
              <span>{name}</span>
            </button>
          ))}
        </div>

        {/* Collection */}
        <div className="sidebar-section playlist-section">
          <p className="sidebar-label">YOUR COLLECTION</p>

          <button
            className="nav-item"
            onClick={() => setActiveNav("Create Playlist")}
          >
            <Plus size={19} />
            <span>Create Playlist</span>
          </button>

          <button
            className={`nav-item ${
              activeNav === "Liked Songs" ? "active" : ""
            }`}
            onClick={() => setActiveNav("Liked Songs")}
          >
            <Heart size={19} />
            <span>Liked Songs</span>
          </button>

          <button
            className="nav-item"
            onClick={() => setActiveNav("Recently Played")}
          >
            <Clock3 size={19} />
            <span>Recently Played</span>
          </button>

          <button
            className={`nav-item ${activeNav === "Upload Music" ? "active" : ""}`}
            onClick={() => setActiveNav("Upload Music")}
          >
            <Plus size={19} />
            <span>Upload Music</span>
          </button>

          <button
            className={`nav-item ${activeNav === "Play Queue" ? "active" : ""}`}
            onClick={() => setActiveNav("Play Queue")}
          >
            <ListMusic size={19} />
            <span>Play Queue</span>
            {playQueue.length > 0 && <span className="track-count">{playQueue.length}</span>}
          </button>

          <button
            className={`nav-item ${activeNav === "Profile & Settings" ? "active" : ""}`}
            onClick={() => setActiveNav("Profile & Settings")}
          >
            <Settings size={19} />
            <span>Profile & Settings</span>
          </button>
        </div>

        {/* Playlists */}
        <div className="sidebar-playlists">
          <p className="sidebar-label">YOUR PLAYLISTS</p>

                   {playlistsLoading ? (
            <p className="empty-message">Loading playlists...</p>
          ) : userPlaylists.length > 0 ? (
            userPlaylists.map((playlist) => (
              <button
                key={playlist.id}
                className="playlist-link"
                onClick={() => setActiveNav(playlist.name)}
              >
                {playlist.name}
              </button>
            ))
          ) : (
            <p className="empty-message">No playlists yet.</p>
          )}
        </div>

        {/* Bottom sidebar */}
        <div className="sidebar-bottom">

          <div className="premium-note">
            <Headphones size={22} />
            <strong>Your music, your way.</strong>
            <span>No ads. Just music.</span>
          </div>

          {/* User profile */}
          <div className="profile">

            <div className="avatar">
              {(
                session.user.user_metadata?.full_name ||
                session.user.email ||
                "N"
              )
                .charAt(0)
                .toUpperCase()}
            </div>

            <div>
              <strong>
                {session.user.user_metadata?.full_name ||
                  "Music Lover"}
              </strong>

              <span>{session.user.email}</span>
            </div>

            <button
              className="sign-out-button"
              onClick={handleSignOut}
            >
              Sign out
            </button>

          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Top bar */}
        <header className="topbar">

          <div className="history-buttons">
            <button aria-label="Go back">
              <ChevronLeft />
            </button>

            <button aria-label="Go forward">
              <ChevronRight />
            </button>
          </div>

          <div className="search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="What do you want to listen to?"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setActiveNav("Search");
              }}
            />

            {search && (
              <button onClick={() => setSearch("")}>
                Clear
              </button>
            )}
          </div>

          <button className="premium-button">
            Explore NoobMusic
          </button>

        </header>

        {/* Page content */}
        <div className="content-area">

          {/* Welcome section */}
          {activeNav !== "Liked Songs" && activeNav !== "Search" && activeNav !== "Play Queue" && activeNav !== "Browse All" && activeNav !== "Profile & Settings" && activeNav !== "Upload Music" && !selectedGenre && !selectedAlbum && !selectedArtist && (
            <section className="welcome-section">

              <div>
                <p className="eyebrow">
                  YOUR MUSIC. YOUR WORLD.
                </p>

                <h1>
                  {profileName.trim() ? `Welcome back, ${profileName.trim()}.` : <>Feel every <span>beat.</span></>}
                </h1>

                <p className="welcome-description">
                  Your music is right where you left it. Pick a song,
                  revisit a favourite, and enjoy your next listening session.
                </p>

                <button
                  className="explore-button"
                  onClick={() => {
                    setActiveNav("Home");
                    setSearch("");
                  }}
                >
                  <Play size={17} fill="currentColor" />
                  Explore music
                </button>
              </div>

              <div className="hero-art">
                <div className="hero-disc">
                  <div className="disc-center">
                    <Music2 size={35} />
                  </div>
                </div>

                <div className="floating-note note-one">
                  ♫
                </div>

                <div className="floating-note note-two">
                  ♪
                </div>
              </div>

              <div className="hero-glow" />
            </section>
          )}

          {/* Featured playlists */}
          {activeNav !== "Liked Songs" && activeNav !== "Search" && activeNav !== "Play Queue" && activeNav !== "Browse All" && activeNav !== "Profile & Settings" && activeNav !== "Upload Music" && !selectedGenre && !selectedAlbum && !selectedArtist && (
            <section className="music-section">

              <div className="section-heading">
                <div>
                  <p className="eyebrow">
                    MADE FOR YOUR MOOD
                  </p>

                  <h2>Discover your sound</h2>
                </div>

                <button
                  className="see-all"
                  onClick={() => setActiveNav("Browse All")}
                >
                  See all
                </button>
              </div>

              <div className="playlist-grid">
                {playlists.map((playlist) => (
                  <button
                    className="playlist-card"
                    key={playlist.title}
                    onClick={() => setActiveNav(playlist.title)}
                  >
                    <div
                      className={`playlist-art ${playlist.color}`}
                    >
                      <span>{playlist.icon}</span>

                      <div className="card-play">
                        <Play
                          fill="currentColor"
                          size={20}
                        />
                      </div>
                    </div>

                    <strong>{playlist.title}</strong>
                    <span>{playlist.subtitle}</span>
                  </button>
                ))}
              </div>
            </section>
          )}


{/* Personalized Home sections */}
{activeNav === "Home" && (
  <section className="music-section home-personalized">
    <div className="section-heading">
      <div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Recently Played</h2></div>
      <button className="see-all" onClick={() => setActiveNav("Recently Played")}>See all</button>
    </div>
    {recentlyPlayedLoading ? (
      <p className="empty-message">Loading your listening history...</p>
    ) : recentlyPlayed.length === 0 ? (
      <p className="empty-message">Your listening history will appear here after you play a song.</p>
    ) : (
      <div className="track-list">
        {recentlyPlayed.slice(0, 4).map((song, index) => (
          <div className="track-row" key={`home-recent-${song.id}`}>
            <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
            <div className={`track-cover ${song.cover_color || "cover-purple"}`}><Music2 size={20} /></div>
            <div className="track-info"><strong>{song.title}</strong><span>{song.artist}</span></div>
            <span className="track-album">{song.album}</span>
            <span className="track-duration">{song.duration}</span>
            <button className="row-play" onClick={() => playTrack({ id: Number(song.track_id), title: song.title, artist: song.artist, album: song.album, color: song.cover_color || "cover-purple", duration: song.duration })} aria-label={`Play ${song.title}`}><Play size={17} /></button>
          </div>
        ))}
      </div>
    )}
  </section>
)}

{activeNav === "Home" && (
  <section className="music-section home-personalized">
    <div className="section-heading">
      <div><p className="eyebrow">SAVED FOR YOU</p><h2>Your Liked Songs</h2></div>
      <button className="see-all" onClick={() => setActiveNav("Liked Songs")}>See all</button>
    </div>
    {likedLoading ? (
      <p className="empty-message">Loading your liked songs...</p>
    ) : likedSongs.length === 0 ? (
      <p className="empty-message">Songs you like will show up here. Tap the heart on a track to save it.</p>
    ) : (
      <div className="playlist-grid">
        {likedSongs.slice(0, 4).map((song) => (
          <button className="playlist-card" key={`home-liked-${song.track_id}`} onClick={() => playTrack({ id: Number(song.track_id), title: song.title, artist: song.artist, album: song.album, color: song.cover_color || "cover-purple", duration: song.duration })}>
            <div className={`playlist-art ${song.cover_color || "cover-purple"}`}><Heart size={34} fill="currentColor" /><div className="card-play"><Play fill="currentColor" size={20} /></div></div>
            <strong>{song.title}</strong><span>{song.artist}</span>
          </button>
        ))}
      </div>
    )}
  </section>
)}

{activeNav === "Home" && (
  <section className="music-section home-personalized">
    <div className="section-heading">
      <div><p className="eyebrow">YOUR COLLECTION</p><h2>Your Playlists</h2></div>
    </div>
    {playlistsLoading ? (
      <p className="empty-message">Loading your playlists...</p>
    ) : userPlaylists.length === 0 ? (
      <p className="empty-message">You haven't created a playlist yet. Create one to see it here.</p>
    ) : (
      <div className="playlist-grid">
        {userPlaylists.slice(0, 4).map((playlist, index) => (
          <button className="playlist-card" key={`home-playlist-${playlist.id}`} onClick={() => setActiveNav(playlist.name)}>
            <div className={`playlist-art ${playlist.cover_color || ["cover-purple", "cover-blue", "cover-pink", "cover-orange"][index % 4]}`}>
              {playlist.cover_image_path ? (
                <img className="playlist-cover-image" src={supabase.storage.from("playlist-covers").getPublicUrl(playlist.cover_image_path).data.publicUrl} alt={`${playlist.name} cover`} />
              ) : <ListMusic size={38} />}
              <div className="card-play"><Play fill="currentColor" size={20} /></div>
            </div>
            <strong>{playlist.name}</strong><span>Your playlist</span>
          </button>
        ))}
      </div>
    )}
  </section>
)}

{/* Albums section */}
{activeNav === "Home" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">EXPLORE YOUR COLLECTION</p>
        <h2>Popular Albums</h2>
      </div>
    </div>

    <div className="playlist-grid">
      {albums.map((album) => (
        <button
          className="playlist-card"
          key={album.id}
          onClick={() => setActiveNav(`Album: ${album.title}`)}
        >
          <div className={`playlist-art ${album.color}`}>
            <Music2 size={38} />

            <div className="card-play">
              <Play fill="currentColor" size={20} />
            </div>
          </div>

          <strong>{album.title}</strong>
          <span>{album.artist}</span>
        </button>
      ))}
    </div>
  </section>
)}

{/* Artists section */}
{activeNav === "Home" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">MEET THE MUSIC MAKERS</p>
        <h2>Popular Artists</h2>
      </div>
    </div>

    <div className="playlist-grid">
      {artists.map((artist) => (
        <button
          className="playlist-card"
          key={artist.id}
          onClick={() => setActiveNav(`Artist: ${artist.name}`)}
        >
          <div className={`playlist-art ${artist.color}`}>
            <Headphones size={38} />
            <div className="card-play">
              <Play fill="currentColor" size={20} />
            </div>
          </div>
          <strong>{artist.name}</strong>
          <span>Artist</span>
        </button>
      ))}
    </div>
  </section>
)}


{/* YouTube Music page */}
{activeNav === "YouTube Music" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">POWERED BY YOUTUBE</p>
        <h2>YouTube Music</h2>
        <p>Search and discover music from YouTube.</p>
      </div>
    </div>

    <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
      <input
        type="text"
        value={youtubeQuery}
        onChange={(e) => setYoutubeQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") searchYouTube();
        }}
        placeholder="Search songs, artists or albums..."
        style={{
          flex: 1,
          minWidth: 0,
          padding: "14px",
          borderRadius: "10px",
          border: "1px solid #444",
          background: "#181818",
          color: "white",
        }}
      />

      <button
        onClick={searchYouTube}
        disabled={youtubeLoading}
        style={{
          padding: "0 20px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
        }}
      >
        {youtubeLoading ? "Searching..." : "Search"}
      </button>
    </div>

    {youtubeError && (
      <p style={{ color: "#ff7777", marginBottom: "20px" }}>
        {youtubeError}
      </p>
    )}

    {selectedYoutubeVideo && (
      <div style={{ marginBottom: "30px" }}>
        <h3>Now Playing</h3>
        <div style={{ position: "relative", paddingTop: "56.25%" }}>
          <iframe
            src={`https://www.youtube.com/embed/${selectedYoutubeVideo.id.videoId}`}
            title={selectedYoutubeVideo.snippet.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              border: 0,
              borderRadius: "12px",
            }}
          />
        </div>
        <h3>{selectedYoutubeVideo.snippet.title}</h3>
        <p>{selectedYoutubeVideo.snippet.channelTitle}</p>
      </div>
    )}

    {youtubeResults.length > 0 && (
      <div>
        <h3>Search Results</h3>

        <div style={{ display: "grid", gap: "14px" }}>
          {youtubeResults.map((video) => (
            <button
              key={video.id.videoId}
              onClick={() => setSelectedYoutubeVideo(video)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "12px",
                textAlign: "left",
                border: "1px solid #333",
                borderRadius: "12px",
                background: "#181818",
                color: "white",
                cursor: "pointer",
              }}
            >
              <img
                src={video.snippet.thumbnails.medium.url}
                alt=""
                style={{
                  width: "120px",
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />

              <span>
                <strong>{video.snippet.title}</strong>
                <br />
                <small>{video.snippet.channelTitle}</small>
              </span>

  <select
    className="add-to-playlist-select"
    defaultValue=""
    disabled={userPlaylists.length === 0}
    aria-label={`Add ${video.snippet.title} to a playlist`}
    onChange={(event) => {
      const playlist = userPlaylists.find(
        (item) => item.id === event.target.value
      );

      if (playlist) {
        addYoutubeToPlaylist(video, playlist);
      }

      event.target.value = "";
    }}
  >
    <option value="" disabled>
      {userPlaylists.length === 0
        ? "Create a playlist first"
        : "Add to playlist"}
    </option>

    {userPlaylists.map((playlist) => (
      <option key={playlist.id} value={playlist.id}>
        {playlist.name}
      </option>
    ))}
  </select>

            </button>
          ))}
        </div>
      </div>
    )}
  </section>
)}


{/* Advanced Search page */}
{activeNav === "Search" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">FIND WHAT YOU LOVE</p>
        <h2>Search NoobMusic</h2>
      </div>
      <span className="track-count">
        {searchTerm ? "Search results" : "Explore your music"}
      </span>
    </div>

    <p className="welcome-description">
      Search songs, artists, albums and your playlists.
    </p>

    <div className="search-filter-tabs" style={{ display: "flex", flexWrap: "wrap", gap: "10px", margin: "22px 0" }}>
      {["All", "Songs", "Artists", "Albums", "Playlists"].map((filter) => (
        <button
          key={filter}
          type="button"
          className={searchFilter === filter ? "explore-button" : "see-all"}
          onClick={() => setSearchFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>

    {!searchTerm ? (
      <p className="empty-message">Start typing in the search bar above to find songs, artists, albums or playlists.</p>
    ) : (
      <>
        {(searchFilter === "All" || searchFilter === "Songs") && (
          <div className="music-section">
            <div className="section-heading">
              <h2>Songs</h2>
              <span className="track-count">{searchSongs.length} found</span>
            </div>
            {searchSongs.length > 0 ? (
              <div className="track-list">
                {searchSongs.map((track, index) => (
                  <div className="track-row" key={track.id}>
                    <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
                    <div className={`track-cover ${track.color}`}><Music2 size={20} /></div>
                    <div className="track-info">
                      <strong>{track.title}</strong>
                      <span>{track.artist}</span>
                    </div>
                    <span className="track-album">{track.album}</span>
                    <span className="track-duration">{track.duration}</span>
                    <button className="like-button" onClick={() => addToQueue(track)} aria-label={`Add ${track.title} to queue`} title="Add to queue">
                      <Plus size={17} />
                    </button>
                    <button className="row-play" onClick={() => playTrack(track)} aria-label={`Play ${track.title}`}>
                      <Play size={17} />
                    </button>
                  </div>
                ))}
              </div>
            ) : <p className="empty-message">No matching songs.</p>}
          </div>
        )}

        {(searchFilter === "All" || searchFilter === "Artists") && (
          <div className="music-section">
            <div className="section-heading">
              <h2>Artists</h2>
              <span className="track-count">{searchArtists.length} found</span>
            </div>
            {searchArtists.length > 0 ? (
              <div className="playlist-grid">
                {searchArtists.map((artist) => (
                  <button className="playlist-card" key={artist.id} onClick={() => setActiveNav(`Artist: ${artist.name}`)}>
                    <div className={`playlist-art ${artist.color}`}><Headphones size={38} /></div>
                    <strong>{artist.name}</strong>
                    <span>Artist</span>
                  </button>
                ))}
              </div>
            ) : <p className="empty-message">No matching artists.</p>}
          </div>
        )}

        {(searchFilter === "All" || searchFilter === "Albums") && (
          <div className="music-section">
            <div className="section-heading">
              <h2>Albums</h2>
              <span className="track-count">{searchAlbums.length} found</span>
            </div>
            {searchAlbums.length > 0 ? (
              <div className="playlist-grid">
                {searchAlbums.map((album) => (
                  <button className="playlist-card" key={album.id} onClick={() => setActiveNav(`Album: ${album.title}`)}>
                    <div className={`playlist-art ${album.color}`}><Music2 size={38} /></div>
                    <strong>{album.title}</strong>
                    <span>{album.artist}</span>
                  </button>
                ))}
              </div>
            ) : <p className="empty-message">No matching albums.</p>}
          </div>
        )}

        {(searchFilter === "All" || searchFilter === "Playlists") && (
          <div className="music-section">
            <div className="section-heading">
              <h2>Your Playlists</h2>
              <span className="track-count">{searchPlaylists.length} found</span>
            </div>
            {searchPlaylists.length > 0 ? (
              <div className="playlist-grid">
                {searchPlaylists.map((playlist) => (
                  <button className="playlist-card" key={playlist.id} onClick={() => setActiveNav(playlist.name)}>
                    <div className="playlist-art cover-purple"><ListMusic size={38} /></div>
                    <strong>{playlist.name}</strong>
                    <span>Your playlist</span>
                  </button>
                ))}
              </div>
            ) : <p className="empty-message">No matching playlists.</p>}
          </div>
        )}
      </>
    )}
  </section>
)}

{/* Play Queue page */}
{activeNav === "Play Queue" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">UP NEXT</p>
        <h2>Play Queue</h2>
      </div>
      <div className="recently-played-actions">
        <span className="track-count">{playQueue.length} songs</span>
        {playQueue.length > 0 && (
          <button className="explore-button" onClick={() => setPlayQueue([])}>
            Clear Queue
          </button>
        )}
      </div>
    </div>

    <div className="music-section">
      <p className="eyebrow">NOW PLAYING</p>
      <div className="track-row selected">
        <div className={`track-cover ${currentTrack.color}`}><Music2 size={20} /></div>
        <div className="track-info">
          <strong>{currentTrack.title}</strong>
          <span>{currentTrack.artist}</span>
        </div>
        <span className="track-album">{currentTrack.album}</span>
        <span className="track-duration">{currentTrack.duration}</span>
      </div>
    </div>

    <div className="music-section">
      <div className="section-heading">
        <h3>Next in queue</h3>
      </div>
      {playQueue.length === 0 ? (
        <p className="empty-message">Your queue is empty. Add songs using the + button next to any track.</p>
      ) : (
        <div className="track-list">
          {playQueue.map((track, index) => (
            <div className="track-row" key={`${track.id}-${index}`}>
              <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
              <div className={`track-cover ${track.color}`}><Music2 size={20} /></div>
              <div className="track-info">
                <strong>{track.title}</strong>
                <span>{track.artist}</span>
              </div>
              <span className="track-album">{track.album}</span>
              <span className="track-duration">{track.duration}</span>
              <button className="row-play" onClick={() => playQueuedTrack(track, index)} aria-label={`Play ${track.title}`} title="Play this song">
                <Play size={17} />
              </button>
              <button className="like-button" onClick={() => removeFromQueue(index)} aria-label={`Remove ${track.title} from queue`} title="Remove from queue">
                <X size={17} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
)}

{/* Browse All page */}
{activeNav === "Browse All" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">FIND YOUR NEXT FAVOURITE</p>
        <h2>Browse All</h2>
      </div>
      <span className="track-count">{genres.length} categories</span>
    </div>

    <p className="welcome-description">
      Explore music by genre, mood and sound. Choose a category to see its songs.
    </p>

    <div className="playlist-grid">
      {genres.map((genre) => (
        <button
          className="playlist-card"
          key={genre.id}
          onClick={() => setActiveNav(`Genre: ${genre.name}`)}
        >
          <div className={`playlist-art ${genre.color}`}>
            <span style={{ fontSize: "42px", fontWeight: 700 }}>{genre.icon}</span>
            <div className="card-play">
              <Play fill="currentColor" size={20} />
            </div>
          </div>
          <strong>{genre.name}</strong>
          <span>{genre.description}</span>
        </button>
      ))}
    </div>
  </section>
)}

{/* Selected genre page */}
{selectedGenre && (
  <section className="music-section album-page">
    <div className={`playlist-art album-page-art ${selectedGenre.color}`}>
      <span style={{ fontSize: "68px", fontWeight: 700 }}>{selectedGenre.icon}</span>
    </div>

    <p className="eyebrow">MUSIC CATEGORY</p>
    <h1>{selectedGenre.name}</h1>
    <p className="welcome-description">{selectedGenre.description}</p>
    <p className="track-count">{selectedGenreTracks.length} songs</p>

    <button
      className="explore-button"
      onClick={() => {
        if (selectedGenreTracks.length > 0) {
          playTrack(selectedGenreTracks[0]);
        }
      }}
      disabled={selectedGenreTracks.length === 0}
    >
      <Play size={17} fill="currentColor" />
      Play {selectedGenre.name}
    </button>

    <div className="section-heading">
      <h2>Songs in {selectedGenre.name}</h2>
    </div>

    {selectedGenreTracks.length === 0 ? (
      <p className="empty-message">No songs in this category yet.</p>
    ) : (
      <div className="track-list">
        {selectedGenreTracks.map((track, index) => (
          <div className="track-row" key={track.id}>
            <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
            <div className={`track-cover ${track.color}`}>
              <Music2 size={20} />
            </div>
            <div className="track-info">
              <strong>{track.title}</strong>
              <span>{track.artist}</span>
            </div>
            <span className="track-duration">{track.duration}</span>
            <button
              className="row-play"
              onClick={() => playTrack(track)}
              aria-label={`Play ${track.title}`}
            >
              <Play size={17} />
            </button>
          </div>
        ))}
      </div>
    )}
  </section>
)}

                    {/* Create Playlist page */}
          {activeNav === "Create Playlist" && (
            <section className="music-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">YOUR COLLECTION</p>
                  <h2>Create a playlist</h2>
                </div>
              </div>

              <form onSubmit={createPlaylist}>
                <input
                  type="text"
                  placeholder="Enter playlist name"
                  value={playlistName}
                  onChange={(event) => setPlaylistName(event.target.value)}
                  maxLength={60}
                />

                <p className="playlist-customize-label">Choose a cover colour</p>
                <div className="playlist-color-picker" role="group" aria-label="Playlist cover colour">
                  {playlistCoverColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`playlist-color-swatch ${color} ${playlistCoverColor === color ? "selected" : ""}`}
                      onClick={() => setPlaylistCoverColor(color)}
                      aria-label={`Choose ${color.replace("cover-", "")} cover`}
                      aria-pressed={playlistCoverColor === color}
                    />
                  ))}
                </div>

                <button type="submit" className="explore-button">
                  <Plus size={17} />
                  Create Playlist
                </button>
              </form>

              {playlistError && (
                <p className="empty-message">{playlistError}</p>
              )}

              {playlistSuccess && (
                <p className="empty-message">{playlistSuccess}</p>
              )}
            </section>
          )}

{/* Upload Music page */}
{activeNav === "Upload Music" && (
  <section className="music-section">
    <div className="section-heading">
      <div>
        <p className="eyebrow">YOUR PERSONAL MUSIC LIBRARY</p>
        <h2>Upload Music</h2>
      </div>
      <span className="track-count">{userTracks.length} uploaded</span>
    </div>

    <p className="welcome-description">
      Upload audio files you own or have permission to store. Your files are kept
      in a private storage folder belonging to your account.
    </p>

    <div className="profile-settings-card" style={{ maxWidth: "720px", marginBottom: "28px" }}>
      <form onSubmit={uploadUserTrack}>
        <div className="profile-form-field">
          <label htmlFor="user-audio-file">Audio file</label>
          <input
            key={audioInputKey}
            id="user-audio-file"
            type="file"
            accept=".mp3,.wav,.m4a,.aac,.ogg,.oga,.flac,audio/*"
            onChange={(event) => {
              setAudioFile(event.target.files?.[0] || null);
              setAudioUploadMessage("");
            }}
            disabled={uploadingAudio}
          />
          <span className="profile-field-hint">
            MP3, WAV, M4A, AAC, OGG or FLAC. Maximum 50 MB per file.
          </span>
          {audioFile && (
            <span className="profile-field-hint">
              Selected: {audioFile.name} ({(audioFile.size / (1024 * 1024)).toFixed(2)} MB)
            </span>
          )}
        </div>

        <div className="profile-form-field">
          <label htmlFor="user-audio-title">Song title</label>
          <input
            id="user-audio-title"
            type="text"
            value={audioTitle}
            onChange={(event) => setAudioTitle(event.target.value)}
            placeholder="Enter song title"
            maxLength={120}
            disabled={uploadingAudio}
          />
        </div>

        <div className="profile-form-field">
          <label htmlFor="user-audio-artist">Artist</label>
          <input
            id="user-audio-artist"
            type="text"
            value={audioArtist}
            onChange={(event) => setAudioArtist(event.target.value)}
            placeholder="Enter artist name"
            maxLength={120}
            disabled={uploadingAudio}
          />
        </div>

        <div className="profile-form-field">
          <label htmlFor="user-audio-album">Album (optional)</label>
          <input
            id="user-audio-album"
            type="text"
            value={audioAlbum}
            onChange={(event) => setAudioAlbum(event.target.value)}
            placeholder="Enter album name"
            maxLength={120}
            disabled={uploadingAudio}
          />
        </div>

        {audioUploadMessage && (
          <p className="profile-settings-message" role="status">
            {audioUploadMessage}
          </p>
        )}

        <button
          type="submit"
          className="profile-save-button"
          disabled={uploadingAudio || !audioFile}
        >
          <Plus size={17} />
          {uploadingAudio ? "Uploading..." : "Upload song"}
        </button>
      </form>
    </div>

    <div className="section-heading">
      <div>
        <p className="eyebrow">STORED IN YOUR ACCOUNT</p>
        <h2>Your uploaded songs</h2>
      </div>
    </div>

    {editingTrackId && (
      <div className="profile-settings-card" style={{ maxWidth: "720px", marginBottom: "24px" }}>
        <form onSubmit={saveUserTrackDetails}>
          <p className="eyebrow">EDIT YOUR MUSIC</p>
          <h3 style={{ marginTop: "0", marginBottom: "18px" }}>Update song details</h3>
          <div className="profile-form-field">
            <label htmlFor="edit-user-audio-title">Song title</label>
            <input
              id="edit-user-audio-title"
              type="text"
              value={editTrackTitle}
              onChange={(event) => setEditTrackTitle(event.target.value)}
              maxLength={120}
              required
              disabled={savingTrackEdit}
            />
          </div>
          <div className="profile-form-field">
            <label htmlFor="edit-user-audio-artist">Artist</label>
            <input
              id="edit-user-audio-artist"
              type="text"
              value={editTrackArtist}
              onChange={(event) => setEditTrackArtist(event.target.value)}
              maxLength={120}
              required
              disabled={savingTrackEdit}
            />
          </div>
          <div className="profile-form-field">
            <label htmlFor="edit-user-audio-album">Album (optional)</label>
            <input
              id="edit-user-audio-album"
              type="text"
              value={editTrackAlbum}
              onChange={(event) => setEditTrackAlbum(event.target.value)}
              maxLength={120}
              disabled={savingTrackEdit}
            />
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="submit" className="profile-save-button" disabled={savingTrackEdit}>
              <Save size={17} />
              {savingTrackEdit ? "Saving..." : "Save changes"}
            </button>
            <button
              type="button"
              onClick={cancelEditingUserTrack}
              disabled={savingTrackEdit}
              style={{ padding: "10px 16px", borderRadius: "8px", border: "1px solid var(--border-color, #444)", background: "transparent", color: "inherit", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )}

    {userTracksLoading ? (
      <p className="empty-message">Loading your uploaded songs...</p>
    ) : userTracks.length === 0 ? (
      <p className="empty-message">You haven't uploaded any songs yet. Your uploaded music will appear here.</p>
    ) : (
  <>
    <div style={{
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: "10px",
  marginBottom: "14px"
}}>
  <label htmlFor="upload-music-sort">Sort by:</label>
<input
  type="text"
  placeholder="Search songs or artists..."
  value={uploadedSongSearch}
  onChange={(event) => setUploadedSongSearch(event.target.value)}
  style={{
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #444",
    background: "#181818",
    color: "white",
    outline: "none",
    minWidth: "220px",
  }}
/>
  <select
    id="upload-music-sort"
    value={audioSortOrder}
    onChange={(event) => setAudioSortOrder(event.target.value)}
  >
    <option value="newest">Recently uploaded</option>
    <option value="oldest">Oldest uploaded</option>
    <option value="title">Title (A–Z)</option>
    <option value="artist">Artist (A–Z)</option>
    <option value="largest">Largest file</option>
  </select>
</div>
      <div className="track-list">
        {filteredUserTracks.map((track, index) => (
          <div className="track-row" key={track.id}>
            <span className="track-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="track-cover cover-purple"><Music2 size={20} /></div>
            <div className="track-info">
              <strong>{track.title}</strong>
              <span>{track.artist}</span>
            </div>
            <span className="track-album">{track.album || "—"}</span>
            <span className="track-duration">
              {(track.file_size / (1024 * 1024)).toFixed(1)} MB
            </span>
            <button
              type="button"
              className="row-play"
              onClick={() => {
                if (currentTrack.id === track.id && currentTrack.audio_path && audioUrl) {
                  setIsPlaying((playing) => !playing);
                } else {
                  playTrack(track);
                }
              }}
              aria-label={`${currentTrack.id === track.id && isPlaying ? "Pause" : "Play"} ${track.title}`}
              title={currentTrack.id === track.id && isPlaying ? "Pause song" : "Play song"}
            >
              {currentTrack.id === track.id && isPlaying ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button
              type="button"
              className="like-button"
              onClick={() => startEditingUserTrack(track)}
              aria-label={`Edit ${track.title}`}
              title="Edit song details"
            >
              <Pencil size={17} />
            </button>
            <button
              type="button"
              className="like-button"
              onClick={() => deleteUserTrack(track)}
              aria-label={`Delete ${track.title}`}
              title="Delete uploaded song"
            >
              <X size={17} />
            </button>
          </div>
              ))}
      </div>
    </>
    )}
  </section>
)}

{/* Selected Playlist */}
{selectedPlaylist && (
  <section className="music-section">
    <p className="eyebrow">YOUR COLLECTION</p>

    <div className={`playlist-art playlist-detail-art ${selectedPlaylist.cover_color || "cover-purple"}`}>
      {playlistCoverPreview ? (
        <img className="playlist-cover-image" src={playlistCoverPreview} alt={`${selectedPlaylist.name} cover`} />
      ) : <ListMusic size={52} />}
    </div>
    <h2>{selectedPlaylist.name}</h2>
    <p className="welcome-description">{selectedPlaylist.description || "Make this playlist your own."}</p>

    <div className="playlist-customization-panel">
      <h3><Palette size={18} /> Customize playlist</h3>
      <div className="playlist-cover-upload">
        <label htmlFor="playlist-cover-file">Custom cover image</label>
        <p>Upload a JPG, PNG, or WebP image (maximum 5 MB).</p>
        <input
          id="playlist-cover-file"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={uploadPlaylistCover}
          disabled={uploadingPlaylistCover}
        />
        {selectedPlaylist.cover_image_path && (
          <button
            type="button"
            className="playlist-remove-cover"
            onClick={removePlaylistCover}
            disabled={uploadingPlaylistCover}
          >
            Remove custom cover
          </button>
        )}
        {coverUploadMessage && <p className="playlist-cover-message">{coverUploadMessage}</p>}
      </div>
      <label htmlFor="playlist-description">Description</label>
      <textarea
        id="playlist-description"
        value={playlistDescription}
        onChange={(event) => setPlaylistDescription(event.target.value)}
        placeholder="Add a description for this playlist"
        maxLength={180}
        rows={3}
      />
      <span className="playlist-character-count">{playlistDescription.length}/180</span>
      <p className="playlist-customize-label">Cover colour</p>
      <div className="playlist-color-picker" role="group" aria-label="Playlist cover colour">
        {playlistCoverColors.map((color) => (
          <button
            key={color}
            type="button"
            className={`playlist-color-swatch ${color} ${playlistCoverColor === color ? "selected" : ""}`}
            onClick={() => setPlaylistCoverColor(color)}
            aria-label={`Choose ${color.replace("cover-", "")} cover`}
            aria-pressed={playlistCoverColor === color}
          />
        ))}
      </div>
      <button
        className="explore-button playlist-save-details"
        onClick={savePlaylistDetails}
        disabled={savingPlaylistDetails || playlistActionLoading}
      >
        <Save size={16} /> {savingPlaylistDetails ? "Saving..." : "Save customization"}
      </button>
    </div>

    <div className="playlist-management">
      <input
        type="text"
        placeholder="New playlist name"
        value={renamePlaylistName}
        onChange={(event) =>
          setRenamePlaylistName(event.target.value)
        }
        maxLength={60}
      />

      <button
        className="explore-button"
        onClick={renamePlaylist}
        disabled={playlistActionLoading}
      >
        Rename Playlist
      </button>

      <button
        className="explore-button"
        onClick={deletePlaylist}
        disabled={playlistActionLoading}
      >
        Delete Playlist
      </button>
    </div>

    {playlistActionMessage && (
      <p className="empty-message">{playlistActionMessage}</p>
    )}
              <p className="welcome-description">
                {playlistSongs.length} songs in this playlist
              </p>

              {playlistSongsLoading ? (
                <p className="empty-message">Loading playlist songs...</p>
              ) : playlistSongs.length === 0 ? (
                <p className="empty-message">
                  This playlist is empty. Add some songs to get started!
                </p>
              ) : (

                
                <div className="track-list">
                  {playlistSongs.map((song, index) => (
                    <div className="track-row" key={song.id}>
                      <span className="track-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className={`track-cover ${song.cover_color || "cover-purple"}`}>
                        <Music2 size={20} />
                      </div>

                      <div className="track-info">
                        <strong>{song.title}</strong>
                        <span>{song.artist}</span>
                      </div>

                      <span className="track-album">{song.album}</span>
                      <span className="track-duration">{song.duration}</span>
                      <button
                       className="like-button"
                       onClick={() => removeFromPlaylist(song)}
                      aria-label={`Remove ${song.title} from playlist`}
                      title="Remove from playlist"
                      >
                      <X size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}


{/* Selected Album Page */}
{selectedAlbum && (
  <section className="music-section album-page">
    <div className={`playlist-art album-page-art ${selectedAlbum.color}`}>
      <Music2 size={65} />
    </div>

    <p className="eyebrow">ALBUM</p>

    <h1>{selectedAlbum.title}</h1>

    <h3>
      <button
        type="button"
        className="artist-link"
        style={{ background: "none", border: "none", padding: 0, color: "inherit", cursor: "pointer", font: "inherit" }}
        onClick={() => setActiveNav(`Artist: ${selectedAlbum.artist}`)}
      >
        {selectedAlbum.artist}
      </button>
    </h3>

    <p className="welcome-description">
      {selectedAlbum.description}
    </p>

    <p className="track-count">
      {selectedAlbumTracks.length} songs
    </p>

    <button
      className="explore-button"
      onClick={() => {
        if (selectedAlbumTracks.length > 0) {
          playTrack(selectedAlbumTracks[0]);
        }
      }}
    >
      <Play size={17} fill="currentColor" />
      Play Album
    </button>

    <div className="track-list">
      {selectedAlbumTracks.map((track, index) => (
        <div className="track-row" key={track.id}>
          <span className="track-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className={`track-cover ${track.color}`}>
            <Music2 size={20} />
          </div>

          <div className="track-info">
            <strong>{track.title}</strong>
            <span>{track.artist}</span>
          </div>

          <span className="track-duration">
            {track.duration}
          </span>

          <button
            className="row-play"
            onClick={() => playTrack(track)}
            aria-label={`Play ${track.title}`}
          >
            <Play size={17} />
          </button>
        </div>
      ))}
    </div>
  </section>
)}



{/* Selected Artist Page */}
{selectedArtist && (
  <section className="music-section album-page">
    <div className={`playlist-art album-page-art ${selectedArtist.color}`}>
      <Headphones size={65} />
    </div>

    <p className="eyebrow">ARTIST</p>
    <h1>{selectedArtist.name}</h1>
    <p className="welcome-description">{selectedArtist.description}</p>
    <p className="track-count">
      {selectedArtistTracks.length} songs · {selectedArtistAlbums.length} albums
    </p>

    <button
      className="explore-button"
      onClick={() => {
        if (selectedArtistTracks.length > 0) {
          playTrack(selectedArtistTracks[0]);
        }
      }}
    >
      <Play size={17} fill="currentColor" />
      Play Artist
    </button>

    {selectedArtistAlbums.length > 0 && (
      <section className="music-section">
        <div className="section-heading">
          <h2>Albums</h2>
        </div>
        <div className="playlist-grid">
          {selectedArtistAlbums.map((album) => (
            <button
              className="playlist-card"
              key={album.id}
              onClick={() => setActiveNav(`Album: ${album.title}`)}
            >
              <div className={`playlist-art ${album.color}`}>
                <Music2 size={38} />
              </div>
              <strong>{album.title}</strong>
              <span>{album.artist}</span>
            </button>
          ))}
        </div>
      </section>
    )}

    <div className="section-heading">
      <h2>Songs</h2>
    </div>
    <div className="track-list">
      {selectedArtistTracks.map((track, index) => (
        <div className="track-row" key={track.id}>
          <span className="track-number">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className={`track-cover ${track.color}`}>
            <Music2 size={20} />
          </div>
          <div className="track-info">
            <strong>{track.title}</strong>
            <span>{track.album}</span>
          </div>
          <span className="track-duration">{track.duration}</span>
          <button
            className="row-play"
            onClick={() => playTrack(track)}
            aria-label={`Play ${track.title}`}
          >
            <Play size={17} />
          </button>
        </div>
      ))}
    </div>
  </section>
)}

          {/* Profile and Settings page */}
          {activeNav === "Profile & Settings" && (
            <section className="music-section profile-settings-page">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">YOUR NOOBMUSIC ACCOUNT</p>
                  <h2>Profile & Settings</h2>
                  <p className="profile-settings-intro">
                    Manage your account details and personal profile.
                  </p>
                </div>
              </div>

              <div className="profile-settings-card">
                <div className="profile-settings-heading">
                  <div className="profile-settings-avatar">
                    {(profileName || session.user.email || "N").charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{profileName.trim() || "Music Lover"}</h3>
                    <p>Your NoobMusic profile</p>
                  </div>
                </div>

                <div className="profile-form-field">
                  <label htmlFor="profile-display-name">Display name</label>
                  <input
                    id="profile-display-name"
                    type="text"
                    value={profileName}
                    onChange={(event) => {
                      setProfileName(event.target.value);
                      setProfileMessage("");
                    }}
                    placeholder="Enter your display name"
                    maxLength={40}
                  />
                  <span className="profile-field-hint">This name appears on your NoobMusic profile.</span>
                </div>

                <div className="profile-account-detail">
                  <Mail size={18} />
                  <div>
                    <span>Email address</span>
                    <strong>{session.user.email}</strong>
                    <small>Your sign-in email cannot be changed here.</small>
                  </div>
                </div>

                <div className="profile-account-detail">
                  <CalendarDays size={18} />
                  <div>
                    <span>Member since</span>
                    <strong>
                      {session.user.created_at
                        ? new Date(session.user.created_at).toLocaleDateString(undefined, {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "Not available"}
                    </strong>
                  </div>
                </div>

                {profileMessage && (
                  <p className="profile-settings-message" role="status">
                    {profileMessage}
                  </p>
                )}

                <button
                  className="profile-save-button"
                  onClick={saveProfile}
                  disabled={savingProfile}
                >
                  <Save size={17} />
                  {savingProfile ? "Saving..." : "Save changes"}
                </button>
              </div>

              <div className="profile-settings-card account-settings-card">
                <div className="profile-settings-heading">
                  <div className="profile-settings-icon"><Settings size={21} /></div>
                  <div>
                    <h3>Account settings</h3>
                    <p>Manage your NoobMusic session.</p>
                  </div>
                </div>
                <div className="account-signout-row">
                  <div>
                    <strong>Sign out</strong>
                    <span>Sign out of NoobMusic on this device.</span>
                  </div>
                  <button className="profile-signout-button" onClick={handleSignOut}>
                    Sign out
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Recently Played page */}
          {activeNav === "Recently Played" && (
            <section className="music-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">YOUR LISTENING HISTORY</p>
                  <h2>Recently Played</h2>
                </div>

                <div className="recently-played-actions">
                  <span className="track-count">
                    {recentlyPlayed.length} plays
                  </span>

                  {recentlyPlayed.length > 0 && (
                    <button
                      className="explore-button"
                      onClick={clearRecentlyPlayed}
                      disabled={clearingHistory}
                    >
                      {clearingHistory ? "Clearing..." : "Clear History"}
                    </button>
                  )}
                </div>
              </div>

              {recentlyPlayedError && (
                <p className="empty-message">
                  {recentlyPlayedError}
                </p>
              )}

              {recentlyPlayedLoading ? (
                <p className="empty-message">
                  Loading listening history...
                </p>
              ) : recentlyPlayed.length === 0 ? (
                <p className="empty-message">
                  No listening history yet. Play a song to see it here!
                </p>
              ) : (
                <div className="track-list">
                  {recentlyPlayed.map((song, index) => (
                    <div className="track-row" key={song.id}>
                      <span className="track-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className={`track-cover ${song.cover_color || "cover-purple"}`}>
                        <Music2 size={20} />
                      </div>

                      <div className="track-info">
                        <strong>{song.title}</strong>
                        <span>{song.artist}</span>
                      </div>

                      <span className="track-album">
                        {song.album}
                      </span>

                      <span className="track-duration">
                        {song.duration}
                      </span>

                      <button
                        className="row-play"
                        onClick={() =>
                          playTrack({
                            id: Number(song.track_id),
                            title: song.title,
                            artist: song.artist,
                            album: song.album,
                            color: song.cover_color || "cover-purple",
                            duration: song.duration,
                          })
                        }
                        aria-label={`Play ${song.title}`}
                      >
                        <Play size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}


          {/* Tracks */}
          {activeNav !== "Recently Played" && activeNav !== "Search" && activeNav !== "Play Queue" && !selectedAlbum && !selectedArtist && !selectedGenre && activeNav !== "Browse All" && activeNav !== "Upload Music" && (
           <section className="music-section tracks-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {activeNav === "Liked Songs"
                    ? "YOUR PERSONAL COLLECTION"
                    : "YOUR NEXT FAVOURITE"}
                </p>

                <h2>
                  {activeNav === "Liked Songs"
                    ? "Liked Songs"
                    : search
                      ? "Search results"
                      : "Popular tracks"}
                </h2>
              </div>

              <span className="track-count">
                {displayedTracks.length} tracks
              </span>
            </div>

            {likedError && (
              <p className="empty-message">
                {likedError}
              </p>
            )}

            {activeNav === "Liked Songs" && likedLoading ? (
              <p className="empty-message">
                Loading your liked songs...
              </p>
            ) : (
              <div className="track-list">

                {displayedTracks.map((track, index) => (
                  <div
                    className={`track-row ${
                      currentTrack.id === track.id
                        ? "selected"
                        : ""
                    }`}
                    key={track.id}
                    onDoubleClick={() => playTrack(track)}
                  >
                    <span className="track-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <button
                      className={`track-cover ${track.color}`}
                      onClick={() => playTrack(track)}
                      aria-label={`Play ${track.title}`}
                    >
                      <Music2 size={20} />
                    </button>

                    <div className="track-info">
                      <strong>{track.title}</strong>
                      <button
                        type="button"
                        className="artist-link"
                        style={{ background: "none", border: "none", padding: 0, color: "inherit", cursor: "pointer", font: "inherit", textAlign: "left" }}
                        onClick={() => setActiveNav(`Artist: ${track.artist}`)}
                      >
                        {track.artist}
                      </button>
                    </div>

                    <span className="track-album">
                      {track.album}
                    </span>

                    <button
                      className={`like-button ${
                        isLiked(track) ? "liked" : ""
                      }`}
                      onClick={() => toggleLike(track)}
                      aria-label={
                        isLiked(track)
                          ? "Remove from liked songs"
                          : "Add to liked songs"
                      }
                    >
                      <Heart
                        size={17}
                        fill={
                          isLiked(track)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    <span className="track-duration">
                      {track.duration}
                    </span>
                    <button
                      className="like-button"
                      onClick={() => addToQueue(track)}
                      aria-label={`Add ${track.title} to queue`}
                      title="Add to queue"
                    >
                      <Plus size={17} />
                    </button>
                    <select
                      className="add-to-playlist-select"
                      defaultValue=""
                      disabled={userPlaylists.length === 0 || addingTrackId === track.id}
                      aria-label={`Add ${track.title} to a playlist`}
                      onChange={(event) => {
                        const playlist = userPlaylists.find(
                          (item) => item.id === event.target.value
                        );

                        if (playlist) {
                          addToPlaylist(track, playlist);
                        }

                        event.target.value = "";
                      }}
                    >
                      <option value="" disabled>
                        {addingTrackId === track.id
                          ? "Adding..."
                          : "Add to playlist"}
                      </option>

                      {userPlaylists.map((playlist) => (
                        <option key={playlist.id} value={playlist.id}>
                          {playlist.name}
                        </option>
                      ))}
                    </select>

                    <button
                      className="row-play"
                      onClick={() => playTrack(track)}
                    >
                      {currentTrack.id === track.id &&
                      isPlaying ? (
                        <Pause size={17} />
                      ) : (
                        <Play size={17} />
                      )}
                    </button>
                  </div>
                ))}

                {displayedTracks.length === 0 &&
                  !likedLoading && (
                    <p className="empty-message">
                      {activeNav === "Liked Songs"
                        ? "You haven't liked any songs yet. Tap a heart on a track to save it here."
                        : "No tracks found. Try another search."}
                    </p>
                  )}

              </div>
            )}
          </section>
          )}

          {/* Footer */}
          <footer className="page-footer">
            <Music2 size={17} />
            <span>NoobMusic</span>
            <span>Made for music lovers.</span>
          </footer>

        </div>
      </main>

      {/* Private uploaded-audio playback */}
      <audio
        ref={audioRef}
        src={audioUrl || undefined}
        preload="metadata"
        onTimeUpdate={(event) => setPlaybackTime(event.currentTarget.currentTime || 0)}
        onLoadedMetadata={(event) => setPlaybackDuration(event.currentTarget.duration || 0)}
        onEnded={() => {
          setIsPlaying(false);
          setPlaybackTime(0);
        }}
        onError={() => {
          setIsPlaying(false);
          setAudioPlaybackError("The audio file could not be decoded by this browser.");
        }}
        style={{ display: "none" }}
      />

      {/* Music player */}
      <footer className="player-bar">

        <div className="now-playing">

          <div
            className={`now-playing-cover ${currentTrack.color}`}
          >
            <Music2 size={22} />
          </div>

          <div className="now-playing-info">
            <strong>{currentTrack.title}</strong>
            <span>{currentTrack.artist}</span>
          </div>

          <button
            className={`player-like ${
              isLiked(currentTrack) ? "liked" : ""
            }`}
            onClick={() => toggleLike(currentTrack)}
            aria-label={
              isLiked(currentTrack)
                ? "Remove from liked songs"
                : "Add to liked songs"
            }
          >
            <Heart
              size={18}
              fill={
                isLiked(currentTrack)
                  ? "currentColor"
                  : "none"
              }
            />
          </button>

        </div>

        <div className="player-center">

          <div className="player-controls">
            <button
              type="button"
              className={shuffleEnabled ? "player-mode-button active" : "player-mode-button"}
              onClick={() => setShuffleEnabled((enabled) => !enabled)}
              aria-label={shuffleEnabled ? "Turn shuffle off" : "Turn shuffle on"}
              aria-pressed={shuffleEnabled}
              title={shuffleEnabled ? "Shuffle on" : "Shuffle off"}
              style={shuffleEnabled ? { color: "#1ed760" } : undefined}
            >
              <Shuffle size={17} />
            </button>

            <button
              aria-label="Previous"
              onClick={previousTrack}
            >
              <SkipBack
                size={20}
                fill="currentColor"
              />
            </button>

            <button
              className="play-button"
              onClick={() => {
                if (currentTrack.audio_path && audioUrl) {
                  setIsPlaying((playing) => !playing);
                } else if (!isPlaying) {
                  setAudioPlaybackError("Choose a song from Upload Music to start playback.");
                } else {
                  setIsPlaying(false);
                }
              }}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause
                  size={19}
                  fill="currentColor"
                />
              ) : (
                <Play
                  size={19}
                  fill="currentColor"
                />
              )}
            </button>

            <button
              aria-label="Next"
              onClick={nextTrack}
            >
              <SkipForward
                size={20}
                fill="currentColor"
              />
            </button>

            <button
              type="button"
              className={repeatMode !== "off" ? "player-mode-button active" : "player-mode-button"}
              onClick={toggleRepeatMode}
              aria-label={`Repeat ${repeatMode === "off" ? "off" : repeatMode === "all" ? "all" : "one"}`}
              aria-pressed={repeatMode !== "off"}
              title={`Repeat: ${repeatMode === "off" ? "Off" : repeatMode === "all" ? "All" : "One"} (click to change)`}
              style={repeatMode !== "off" ? { color: "#1ed760", position: "relative" } : { position: "relative" }}
            >
              <Repeat size={17} />
              {repeatMode === "one" && (
                <span style={{ position: "absolute", top: "-4px", right: "-5px", fontSize: "9px", fontWeight: 800, lineHeight: 1, color: "#1ed760" }}>1</span>
              )}
            </button>
          </div>

          <div className="progress-area">
            <span>{formatAudioTime(playbackTime)}</span>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: playbackDuration > 0
                    ? `${(playbackTime / playbackDuration) * 100}%`
                    : "0%",
                }}
              />
            </div>

            <span>{playbackDuration > 0 ? formatAudioTime(playbackDuration) : (currentTrack.duration || "0:00")}</span>
          </div>
          {audioPlaybackError && (
            <p className="audio-playback-message" role="status">{audioPlaybackError}</p>
          )}

        </div>

        <div className="player-extras">
          <Mic2 size={17} />
          <button
            type="button"
            className="player-queue-button"
            onClick={() => setActiveNav("Play Queue")}
            aria-label="Open play queue"
            title={`Play Queue (${playQueue.length})`}
          >
            <ListMusic size={18} />
          </button>
          <Volume2 size={19} />

          <div className="volume-track">
            <div />
          </div>
        </div>

      </footer>
    </div>
  );
}

export default App;

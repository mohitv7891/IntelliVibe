import { useState, useCallback } from "react";

const GOOGLE_TTS_API_KEY = import.meta.env.VITE_GOOGLE_TTS_API_KEY; 

const useTextToSpeech = () => {
  const [isBotSpeaking, setIsBotSpeaking] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  const speak = useCallback(async (t) => {
    const text =
      t ||
      "Please Introduce yourself";
    if (!text) return;

    setIsBotSpeaking(true);

    try {
      // Call Google Text-to-Speech API
      const response = await fetch(
        `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GOOGLE_TTS_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: { text },
            voice: {
              languageCode: "en-IN", 
              name: "en-IN-Wavenet-B", 
              ssmlGender: "MALE",
            },
            audioConfig: {
              audioEncoding: "MP3",
              speakingRate: 0.98,
              pitch: 2.0, 
              volumeGainDb: 2.0,
              effectsProfileId: ["headphone-class-device", "medium-bluetooth-speaker-class-device"], // enhances clarity
          
            },
          }),
        }
      );

      const data = await response.json();

      if (!data.audioContent) {
        console.error("[Google TTS] No audio content returned:", data);
        setIsBotSpeaking(false);
        return;
      }

      // Convert base64 to playable audio
      const audioBlob = new Blob(
        [Uint8Array.from(atob(data.audioContent), (c) => c.charCodeAt(0))],
        { type: "audio/mp3" }
      );
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);

      // Play audio
      const audio = new Audio(url);
      audio.onended = () => setIsBotSpeaking(false);
      await audio.play();
    } catch (error) {
      console.error("[Google TTS Error]", error);
      setIsBotSpeaking(false);
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    setIsBotSpeaking(false);
    const audioElems = document.getElementsByTagName("audio");
    for (let audio of audioElems) audio.pause();
  }, []);

  return { isBotSpeaking, speak, stopSpeaking, audioUrl };
};

export default useTextToSpeech;

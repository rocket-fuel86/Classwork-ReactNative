import Container from "@/components/ui/container";
import { StyleSheet, Text, TouchableOpacity, ScrollView } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useAudioPlayer } from 'expo-audio';
import { useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context";

export default function MediaScreen() {
    const [currentVideo, setCurrentVideo] = useState(0)

    const videos = [
        'https://lorem.video/720p',
        'https://samplelib.com/mp4/sample-5s.mp4',
    ]

    const videoPlayer = useVideoPlayer(videos[currentVideo], player => {
        player.loop = true
    })

    const audioPlayer = useAudioPlayer('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    
    return (
        <SafeAreaView>
            <ScrollView>
                <Container style={{ height: 500, paddingVertical: 15, gap: 2 }}>
                    <VideoView
                        style={styles.video}
                        player={videoPlayer}
                        allowsPictureInPicture
                    />
                    <TouchableOpacity
                        style={[styles.nextButton, {
                            height: '10%',
                            backgroundColor: '#91345b',
                        }]}
                        onPress={async () => {
                            let nextIndex = currentVideo + 1;
                            if (nextIndex >= videos.length) {
                                nextIndex = 0;
                            }
                            await videoPlayer.replaceAsync(videos[nextIndex]);
                            setCurrentVideo(nextIndex);
                        }}
                    >
                        <Text style={styles.nextButtonText}>
                            Next video
                        </Text>
                    </TouchableOpacity>
                </Container>
                <Container>
                    <TouchableOpacity
                        style={[styles.nextButton, {
                            backgroundColor: 'lightgreen',
                            marginVertical: 5,
                        }]}
                        onPress={() => {
                            audioPlayer.seekTo(0)
                            audioPlayer.play()
                        }}
                    >
                        <Text style={styles.nextButtonText}>
                            Play audio
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.nextButton, { backgroundColor: 'lightcoral' }]}
                        onPress={() => {
                            audioPlayer.pause()
                        }}
                    >
                        <Text style={styles.nextButtonText}>
                            Stop audio
                        </Text>
                    </TouchableOpacity>
                </Container>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    video: {
        width: '100%',
        height: '90%',
        objectFit: 'contain',
        borderRadius: 8,
        marginBottom: 5
    },
    nextButton: {
        width: '100%',
        borderRadius: 8,
        justifyContent: 'center',
        paddingVertical: 10
    },
    nextButtonText: {
        textAlign: 'center',
        fontSize: 16,
        color: 'white',
        textTransform: "uppercase",
        fontWeight: 'bold'
    }
})
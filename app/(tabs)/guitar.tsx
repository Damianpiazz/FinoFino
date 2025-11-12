import { Mic, MicOff } from "lucide-react-native"
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View
} from "react-native"

import StringSelector from "../../components/string-selector"
import TunerDisplay from "../../components/tuner-display"
import { useTuner } from "../../hooks/use-tuner"

const guitarStrings = [
  { name: "E", frequency: 82.41, string: "6 (E grave)" },
  { name: "A", frequency: 110.0, string: "5 (A)" },
  { name: "D", frequency: 146.83, string: "4 (D)" },
  { name: "G", frequency: 196.0, string: "3 (G)" },
  { name: "B", frequency: 246.94, string: "2 (B)" },
  { name: "E", frequency: 329.63, string: "1 (E agudo)" },
]

export default function GuitarTunerScreen() {
  const colorScheme = useColorScheme()

  const {
    strings,
    targetString,
    targetNote,
    tuningAccuracy,
    detectedFrequency,
    detectedTone,
    isListening,
    toggleListening,
    handleStringSelect,
  } = useTuner(guitarStrings)

  const styles = colorScheme === "dark" ? darkStyles : lightStyles

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/icon.png")}
          style={styles.iconImage}
          resizeMode="contain"
        />
        <Text style={styles.title}>Afinador de Guitarra</Text>
      </View>

      <View style={styles.card}>
        <TunerDisplay
          currentNote={detectedTone || targetNote}
          targetNote={targetNote}
          tuningAccuracy={tuningAccuracy}
          frequency={detectedFrequency || 0}
          isListening={isListening}
        />

        <StringSelector
          strings={strings}
          currentString={targetString.string}
          onSelectString={handleStringSelect}
        />

        <View style={styles.controls}>
          <TouchableOpacity
            onPress={toggleListening}
            style={[
              styles.listenButton,
              isListening ? styles.stopButton : styles.startButton,
            ]}
          >
            {isListening ? (
              <MicOff color="white" size={20} />
            ) : (
              <Mic color="white" size={20} />
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionText}>
          Toca una cuerda y ajustala hasta que la aguja esté centrada
        </Text>
        <Text style={styles.instructionText}>
          Selecciona la cuerda que deseas afinar
        </Text>
      </View>
    </ScrollView>
  )
}

const darkStyles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#0f172a",
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 40,
  },
  iconImage: {
    width: 28,
    height: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  card: {
    width: "100%",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  controls: {
    marginTop: 24,
    alignItems: "center",
  },
  listenButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#10b981",
  },
  stopButton: {
    backgroundColor: "#ef4444",
  },
  instructions: {
    marginTop: 24,
    alignItems: "center",
  },
  instructionText: {
    color: "#94a3b8",
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
  },
})

const lightStyles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#ffffff",
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 40,
  },
  iconImage: {
    width: 28,
    height: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2937",
  },
  card: {
    width: "100%",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  controls: {
    marginTop: 24,
    alignItems: "center",
  },
  listenButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#10b981",
  },
  stopButton: {
    backgroundColor: "#ef4444",
  },
  instructions: {
    marginTop: 24,
    alignItems: "center",
  },
  instructionText: {
    color: "#475569",
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
  },
})

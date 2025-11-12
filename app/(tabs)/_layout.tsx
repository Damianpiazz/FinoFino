import { Tabs } from "expo-router";
import { Guitar, Music, Sparkles, Sun } from "lucide-react-native";
import { useColorScheme } from "react-native";

export default function TabsLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: "fade",
        lazy: false,
        tabBarActiveTintColor: "#10b981",
        tabBarInactiveTintColor: "#64748b",
        tabBarStyle: {
          backgroundColor: colorScheme === "dark" ? "#020617" : "#111827",
          borderTopColor: "#1e293b",
          height: 70,
          paddingBottom: 16,
          marginBottom: 26,
          paddingTop: 6,
        },
      }}
    >
      <Tabs.Screen
        name="guitar"
        options={{
          title: "Guitarra",
          tabBarIcon: ({ color, size }) => <Guitar color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="bass"
        options={{
          title: "Bajo",
          tabBarIcon: ({ color, size }) => <Music color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="ukulele"
        options={{
          title: "Ukelele",
          tabBarIcon: ({ color, size }) => <Sun color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="violin"
        options={{
          title: "Violín",
          tabBarIcon: ({ color, size }) => <Sparkles color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}

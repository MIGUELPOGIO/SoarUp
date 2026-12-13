import Constants from "expo-constants";
import { WebView } from "react-native-webview";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, Button } from "react-native";
import { useState } from "react";
export default function Dashboard() {
  const host = Constants.expoConfig?.hostUri?.split(":")[0];
  const local = __DEV__ && host && /^(?:192\.168\.|10\.|172\.(?:1[6-9]|2[0-9]|3[01])\.)[0-9.]+$/.test(host)
    ? "http://" + host + ":3000"
    : undefined;
  const url = process.env.EXPO_PUBLIC_STRIDE_URL || local;
  const [attempt, retry] = useState(0);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F5F0" }}>
      {url && (url === local || url.startsWith("https://")) ? (
        <WebView
          key={attempt}
          source={{ uri: url }}
          originWhitelist={[new URL(url).origin]}
          onShouldStartLoadWithRequest={(request) =>
            request.url.startsWith(new URL(url).origin + "/") ||
            request.url === "about:blank"
          }
          domStorageEnabled
          renderError={() => (
            <Button
              title="Reconnect to SoarUp"
              onPress={() => retry(attempt + 1)}
            />
          )}
        />
      ) : (
        <Text>
          Set EXPO_PUBLIC_STRIDE_URL to your HTTPS SoarUp deployment and restart
          Expo.
        </Text>
      )}
    </SafeAreaView>
  );
}

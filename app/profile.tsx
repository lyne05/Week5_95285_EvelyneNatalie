import { Link, useLocalSearchParams } from "expo-router";
import { Button, Image, Text, View } from "react-native";

export default function profile() {
  const { username, email, photo } = useLocalSearchParams<{
    username: string;
    email: string;
    photo: string;
  }>();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Image
        source={{ uri: photo }}
        style={{ width: 100, height: 100, borderRadius: 50 }}
      />

      <Text>{username}'s Profile</Text>
      <Text>{email}</Text>

      <Link href="./home" push asChild>
        <Button title="Go to Home Screen" />
      </Link>
    </View>
  );
}

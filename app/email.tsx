import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import styles from "./AppStyles";

export default function email() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Email List Page</Text>

      <View style={styles.spaceContainer}>
        <Link href="./home" push asChild>
          <Button title="Go to Home Screen" />
        </Link>
      </View>
    </View>
  );
}

import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import styles from "./AppStyles";

export default function home() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Navigation List</Text>

      <View style={styles.spaceContainer}>
        <Link href="./email" push asChild>
          <Button title="Go to Email Screen" />
        </Link>
      </View>

      <View style={styles.spaceContainer}>
        <Link href="./userList" push asChild>
          <Button title="Go to User List Page" />
        </Link>
      </View>
    </View>
  );
}

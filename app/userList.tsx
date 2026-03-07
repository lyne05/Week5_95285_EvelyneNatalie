import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import {
  Avatar,
  Card,
  Chip,
  IconButton,
  Searchbar,
  Text,
} from "react-native-paper";
import styles from "./AppStyles";
import userData from "./data.json";

export default function Index() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredUsers = userData.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const toggleFavorite = (index: number) => {
    if (favorites.includes(index)) {
      setFavorites(favorites.filter((item) => item !== index));
    } else {
      setFavorites([...favorites, index]);
    }
  };

  useEffect(() => {
    console.log("Total favorite:", favorites.length);
  }, [favorites]);

  const goToProfile = (user: any) => {
    router.push(
      `/profile?username=${user.name}&email=${user.email}&photo=${user.photo_url}`,
    );
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: "User List" }} />

      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search user..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
          placeholderTextColor="#100C08"
        />
      </View>

      <ScrollView>
        {filteredUsers.map((user, index) => (
          <View style={styles.container} key={index}>
            <Card style={styles.card} onPress={() => goToProfile(user)}>
              <Card.Content style={styles.row}>
                <Avatar.Image
                  size={60}
                  source={{ uri: user.photo_url }}
                  style={styles.avatar}
                />

                <View style={styles.textContainer}>
                  <Text style={styles.nameText}>{user.name}</Text>
                  <Text style={styles.emailText}>{user.email}</Text>

                  {favorites.includes(index) && (
                    <Chip
                      style={styles.favoriteChip}
                      textStyle={styles.chipText}
                    >
                      Favorite
                    </Chip>
                  )}
                </View>

                <IconButton
                  icon={favorites.includes(index) ? "heart" : "heart-outline"}
                  iconColor={
                    favorites.includes(index)
                      ? styles.favoriteActive.color
                      : styles.favoriteInactive.color
                  }
                  size={24}
                  onPress={() => toggleFavorite(index)}
                />
              </Card.Content>
            </Card>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

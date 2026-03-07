import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
  },

  searchContainer: {
    padding: 10,
    backgroundColor: "white",
  },

  searchBar: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    elevation: 2,
  },

  searchInput: {
    color: "#100C08",
  },

  container: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "white",
  },

  card: {
    width: "100%",
    backgroundColor: "white",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    marginRight: 10,
  },

  textContainer: {
    flex: 1,
  },

  nameText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#100C08",
  },

  emailText: {
    fontSize: 14,
    color: "#100C08",
    marginBottom: 5,
  },

  favoriteChip: {
    alignSelf: "flex-start",
    backgroundColor: "#ffe6e6",
    marginTop: 4,
  },

  chipText: {
    color: "red",
    fontSize: 12,
  },

  favoriteActive: {
    color: "red",
  },

  favoriteInactive: {
    color: "gray",
  },

  spaceContainer: {
    marginVertical: 6,
  },
});

export default styles;

import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("Divya Chauhan");
  const [gpid, setGpid] = useState("");
  const [contact, setEmail] = useState("");
  const [bio, setBio] = useState("");

  let filledFields = 0;

  if (name.trim() !== "") filledFields++;
  if (gpid.trim() !== "") filledFields++;
  if (contact.trim() !== "") filledFields++;
  if (bio.trim() !== "") filledFields++;

const percentComplete = (filledFields / 4) * 100;
  const savedChanges = () => alert("Profile Updated!");

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <Image source={require("./assets/image.jpg")} style={styles.profileImage} />
        <Text style={styles.profileName}>{name}</Text>
        <Text style={styles.profileGPID}>{gpid}</Text>
        <Text style={styles.profileContact}>{contact}</Text>
        <Text style={styles.profileBio}>{bio}</Text>

        {name && gpid && contact ? (
          <Text style={styles.verifiedBadge}>🌟 Verified Profile</Text>
        ) : null}
      </View>

      <View style={styles.editSection}>
        <Text style={styles.sectionTitle}>Edit Profile</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your GPID"
          value={gpid}
          onChangeText={setGpid}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your email id"
          value={contact}
          onChangeText={setEmail}
        />
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Write a short bio"
          multiline
          value={bio}
          onChangeText={setBio}
        />

        <Button title="Save Changes" onPress={savedChanges} />

        <Text style={{ marginTop: 15, fontWeight: "bold" }}>
          Profile Completion: {percentComplete}%
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${percentComplete}%` }]} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#dcc2c2ff" },
  profileSection: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#dcc2c2ff",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#5e4c4cff",
  },
  profileImage: { width: 120, height: 120, borderRadius: 60, marginBottom: 10 },
  profileName: { fontSize: 22, fontWeight: "bold" },
  profileGPID: { fontSize: 16, color: "black" },
  profileContact: { fontSize: 16, marginTop: 5 },
  profileBio: { fontSize: 14, fontStyle: "italic", marginTop: 10, textAlign: "center" },
  verifiedBadge: { marginTop: 8, color: "green", fontWeight: "bold" },
  editSection: {
    backgroundColor: "#e6eaceff",
    padding: 20,
    margin: 10,
    borderRadius: 8,
    elevation: 2,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  progressBar: {
    height: 15,
    backgroundColor: "#ddd",
    borderRadius: 8,
    marginTop: 8,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#4caf50" },
});















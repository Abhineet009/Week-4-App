// App.js
import React from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Food Rescue</Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Donate Food</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <View style={styles.heroText}>
          <Text style={styles.heroTitle}>Save Food, Help Your Community</Text>
          <Text style={styles.heroDescription}>
            Connect surplus food from homes, restaurants, and shops to people in need. Reduce waste and fight hunger together.
          </Text>
          <TouchableOpacity style={styles.getStartedBtn}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        </View>
        <Image
          style={styles.heroImage}
          source={{ uri: "https://images.unsplash.com/photo-1586201375761-83865001c1e3" }}
        />
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.featureCards}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Easy Food Donation</Text>
            <Text style={styles.cardDesc}>Post surplus food easily with photos and location.</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Real-Time Notifications</Text>
            <Text style={styles.cardDesc}>Receive instant alerts when food is available nearby.</Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Track Donations</Text>
            <Text style={styles.cardDesc}>Monitor your donation from donor to recipient for transparency.</Text>
          </View>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Us</Text>
        <Text style={styles.sectionDesc}>
          Our app aims to reduce food waste and fight hunger by connecting donors with those in need. Together, we can make a difference in our community.
        </Text>
      </View>

      {/* Contact Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text style={styles.sectionDesc}>Email: info@foodrescue.com | Phone: +123 456 7890</Text>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 Food Rescue. All Rights Reserved.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f8f8",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#ff7043",
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  button: {
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  buttonText: {
    color: "#ff7043",
    fontWeight: "bold",
  },
  hero: {
    flexDirection: "column",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#ffe0b2",
  },
  heroText: {
    marginBottom: 20,
    alignItems: "center",
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  heroDescription: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 22,
  },
  getStartedBtn: {
    backgroundColor: "#ff7043",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  getStartedText: {
    color: "white",
    fontWeight: "bold",
  },
  heroImage: {
    width: 300,
    height: 200,
    borderRadius: 10,
  },
  section: {
    padding: 30,
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },
  sectionDesc: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  featureCards: {
    flexDirection: "column",
    alignItems: "center",
    gap: 15,
    marginTop: 10,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: 300,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    backgroundColor: "#ff7043",
    padding: 20,
    alignItems: "center",
  },
  footerText: {
    color: "white",
  },
});

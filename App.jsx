
import React from "react";
import { StatusBar, Text, View, StyleSheet, Platform, Image, Pressable, Linking, Alert } from "react-native";
import FastImage from "react-native-fast-image";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

function App() {
  const OpenGitHub = () => {
    const url = "https://github.com/Gowtham-Sasanapuri"

    let open = Linking.canOpenURL(url)
    if (open) {
      Linking.openURL(url)
    } else {
      Alert.alert("Cannot able to open the GitHub")
    }
  }

  const OpenLinkedIn = () => {
    const url = "https://www.linkedin.com/in/gowtham-sasanapuri-96555432a"

    let open = Linking.canOpenURL(url)
    if (open) {
      Linking.openURL(url)
    } else {
      Alert.alert("Cannot able to open the GitHub")
    }
  }

  const OpenInstagram = () => {
    const url = "https://www.instagram.com/this_is_gowtham_sasanapuri/?__pwa=1"

    let open = Linking.canOpenURL(url)
    if (open) {
      Linking.openURL(url)
    } else {
      Alert.alert("Cannot able to open the GitHub")
    }
  }

  return (
    <SafeAreaProvider>
      {/* StatusBar at the top */}
      <StatusBar
        backgroundColor="#6163fb"          // Android background color
        barStyle="dark-content"            // Icon/text color (Android & iOS)
        hidden={false}                      // Make sure it's visible
        translucent={true}                  // Allows content under StatusBar
      />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.profilecontainer}>
            <Image
              source={require("./images/me.jpg")}
              style={styles.profileImg}
            ></Image>
          </View>

          <View>
            <Text style={styles.Name}> Gowtham Sasanapuri</Text>
          </View>

          <View>
            <Text style={styles.profession}>Full Stack & AI Engineer</Text>
          </View>

          <View style={styles.ImgContainer}>
            <FastImage
              source={require("./images/location.gif")}
              style={styles.location}></FastImage>
            <Text>India,Andhra Pradesh</Text>
          </View>
          <View>
            <Text>mail id : gowthamsasanapuri.work@gmail.com</Text>
          </View>

          <View style={styles.AboutMe}>
            <Text style={styles.Header}>About Me</Text>
            <Text style={styles.text}>Full Stack Developer & Machine Learning Engineer passionate about building interactive and user-friendly apps. Skilled in React, React Native, and AI technologies to create seamless mobile and web experiences.</Text>
          </View>

          <View style={styles.Social}>
            <Pressable onPress={OpenGitHub}>
              <Image
                source={require("./images/social.png")}></Image>
            </Pressable>
            <Pressable onPress={OpenLinkedIn}>
              <Image
                source={require("./images/linkedin.png")}></Image>
            </Pressable>
            <Pressable onPress={OpenInstagram}>
              <Image
                source={require("./images/instagram.png")}></Image>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({

  Social: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    // borderWidth : 2,
    width: "100%",
    top: "2%"
  },

  AboutMe: {
    top: 4,
    justifyContent: "center",
    alignItems: "center",
    // borderWidth : 3
  },

  Header: {
    fontSize: 22,
    fontWeight: 400
    // color:"#0a0a0aff",
  },

  text: {
    textAlign: "center",
    fontSize: 15,
    padding: 10
  },

  location: {
    height: 30,
    width: 30,
    backgroundColor:"transparent",
    // borderWidth : 1
  },
  ImgContainer: {
    flex: 0.0,
    alignItems: "center",
    justifyContent: "center",
    // borderWidth : 1,
    flexWrap: "wrap",
    flexDirection: "row",
    width: "100%"
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#fff2f232",
    padding: 10, // Matches StatusBar for seamless look
    justifyContent: "center",
    alignItems: "center",
  },
  profileImg: {
    height: "90%",
    width: "40%",
    borderRadius: 100,
    shadowColor: "#000",
    elevation : 120,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 500,
  },
  container: {
    borderColor: "#ffffffff",
    borderWidth: 2,
    // height:"10%",
    width: "95%",
    // paddingLeft : 20,
    flex: 0.65,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
  },
  profilecontainer: {
    height: "30%",
    width: "100%",
    // borderColor : "#37e77aff",
    alignItems: "center",
    justifyContent: "center",
    // borderWidth:3
  },
  Name: {
    fontSize: 30,
    fontWeight: 600,
    color: "#000000ff"
  },
  profession: {
    color: "#1c9ee4ff",
    fontSize: 20
  }
});

export default App;

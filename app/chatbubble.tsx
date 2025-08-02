import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// Define the shape of props for ChatBubble
interface ChatBubbleProps {
  role: "user" | "model";
  text: string;
  onSpeech: () => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ role, text, onSpeech }) => {
  return (
    <View
      style={[
        styles.chatItem,
        role === "user" ? styles.userChatItem : styles.modelChatItem,
      ]}
    >
      <Text style={styles.chatText}>{text}</Text>
      <TouchableOpacity onPress={onSpeech} style={styles.speechButton}>
        <Ionicons
          name={role === "user" ? "volume-mute" : "volume-high"}
          size={24}
          color="#FFF"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  chatItem: {
    maxWidth: '80%',
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  userChatItem: {
    backgroundColor: '#6200EE',
    alignSelf: 'flex-end',
  },
  modelChatItem: {
    backgroundColor: '#03DAC6',
    alignSelf: 'flex-start',
  },
  chatText: {
    fontSize: 16,
    color: '#FFF',
    flex: 1,
    flexWrap: 'wrap',
  },
  speechButton: {
    marginLeft: 8,
    padding: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 8,
  },
});

export default ChatBubble;
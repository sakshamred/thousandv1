import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '../../lib/ThemeContext';
import { useSimulation } from '../../lib/SimulationContext';
import { F, TS, GRID } from '../../lib/theme';
import { PersonaChatBubble } from '../../components/PersonaChatBubble';
import { Label } from '../../components/Label';
import { getInitials } from '../../lib/format';
import { chatWithPersona } from '../../lib/api';
import { getApiKey } from '../../lib/storage';
import type { Message } from '../../lib/types';

const SUGGESTED_QUESTIONS = [
  'what would make you share this?',
  "what's your biggest objection?",
  'would you pay for this?',
  'what would you compare this to?',
];

export default function PersonaChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const router = useRouter();
  const { currentIdea, currentResult } = useSimulation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  const persona = currentResult?.personas.find((p) => p.id === id);

  useEffect(() => {
    if (persona) {
      setMessages([
        { id: '0', role: 'assistant', text: persona.reaction },
      ]);
    }
  }, [persona?.id]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || sending || !persona) return;
    setSending(true);
    setShowSuggestions(false);

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text: text.trim() };
    setMessages((m) => [...m, userMsg]);
    setInput('');

    try {
      const apiKey = await getApiKey();
      if (!apiKey) return;

      const response = await chatWithPersona(
        persona,
        currentIdea,
        messages.filter((m) => m.id !== '0'),
        text.trim(),
        apiKey
      );

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: response,
      };
      setMessages((m) => [...m, assistantMsg]);
    } catch (e) {
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: '(failed to respond. try again.)',
      };
      setMessages((m) => [...m, errMsg]);
    }

    setSending(false);
  };

  if (!persona) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontFamily: F.mono, fontSize: TS.small, color: theme.text.tertiary }}>
            persona not found.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const sentiment = theme.sentiment[persona.sentiment];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }} edges={['top', 'left', 'right']}>
      <StatusBar style={theme.statusBar === 'light-content' ? 'light' : 'dark'} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: GRID.ph,
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: theme.line,
          }}
        >
          <Pressable onPress={() => router.back()} style={{ marginRight: 16 }}>
            <Text style={{ fontFamily: F.mono, fontSize: TS.body, color: theme.text.primary }}>
              ←
            </Text>
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: F.monoBold, fontSize: TS.small, color: theme.text.primary }}>
              {persona.name}
            </Text>
            <Text style={{ fontFamily: F.mono, fontSize: TS.micro, color: theme.text.secondary }}>
              {persona.role}
            </Text>
          </View>

          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              borderWidth: 1,
              borderColor: sentiment.text,
              backgroundColor: sentiment.bg,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontFamily: F.monoBold, fontSize: TS.micro, color: sentiment.text }}>
              {getInitials(persona.name)}
            </Text>
          </View>
        </View>

        {/* Sentiment label */}
        <View style={{ paddingHorizontal: GRID.ph, paddingVertical: 8 }}>
          <Text style={{ fontFamily: F.mono, fontSize: TS.micro, color: theme.text.tertiary }}>
            sentiment:{' '}
            <Text style={{ color: sentiment.text }}>{persona.sentiment}</Text>
          </Text>
        </View>

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: GRID.ph, paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
          renderItem={({ item }) => (
            <PersonaChatBubble text={item.text} isUser={item.role === 'user'} />
          )}
        />

        {/* Suggested questions */}
        {showSuggestions && messages.length <= 1 && (
          <View
            style={{
              paddingHorizontal: GRID.ph,
              paddingBottom: 8,
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            {SUGGESTED_QUESTIONS.map((q) => (
              <Pressable
                key={q}
                onPress={() => sendMessage(q)}
                style={{
                  borderWidth: 1,
                  borderColor: theme.line,
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                }}
              >
                <Text
                  style={{
                    fontFamily: F.mono,
                    fontSize: 12,
                    color: theme.text.secondary,
                  }}
                >
                  {q}
                </Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Input */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: GRID.ph,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: theme.line,
            paddingBottom: Platform.OS === 'ios' ? 32 : 12,
          }}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="ask them anything..."
            placeholderTextColor={theme.text.ghost}
            style={{
              flex: 1,
              fontFamily: F.mono,
              fontSize: TS.small,
              color: theme.text.primary,
              paddingVertical: 8,
            }}
            onSubmitEditing={() => sendMessage(input)}
            returnKeyType="send"
            editable={!sending}
          />
          <Pressable
            onPress={() => sendMessage(input)}
            disabled={!input.trim() || sending}
            style={{ marginLeft: 12, opacity: input.trim() && !sending ? 1 : 0.3 }}
          >
            <Text style={{ fontFamily: F.mono, fontSize: TS.body, color: theme.text.primary }}>
              ↑
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

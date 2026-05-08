import React, { useRef } from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function HomeScreen() {
  const containerRef = useRef<View>(null);
  const text1Ref = useRef<Text>(null);
  const text2Ref = useRef<Text>(null);

  useGSAP(() => {
    gsap.fromTo(
      [text1Ref.current, text2Ref.current],
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.3, ease: 'power3.out', delay: 0.2 }
    );
  }, { scope: containerRef });

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View ref={containerRef} className="flex-1 justify-center px-6">
        <Text
          ref={text1Ref}
          className="text-4xl font-bold tracking-tight text-black mb-6"
        >
          Designing for intention, not attention.
        </Text>
        <Text
          ref={text2Ref}
          className="text-2xl font-light leading-9 text-gray-800"
        >
          I am a London based Experience Designer building calm, seamless technology that gives people their time back.
        </Text>
      </View>
    </SafeAreaView>
  );
}

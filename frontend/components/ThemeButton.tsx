import React, { useState, useRef } from "react";
import { View, TouchableOpacity, StyleSheet, PanResponder, Animated, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ThemeSelector from "./ThemeSelector";
import { useTheme } from "@/contexts/ThemeContext";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function ThemeButton() {
  const [visible, setVisible] = useState(false);
  const { colors } = useTheme();
  const isDragging = useRef(false);
  const dragDistance = useRef(0);

  const initialX = SCREEN_WIDTH - 60;
  const initialY = SCREEN_HEIGHT - 120;

  const pan = useRef(new Animated.ValueXY({ x: initialX, y: initialY })).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        isDragging.current = false;
        dragDistance.current = 0;
        pan.setOffset({
          x: (pan.x as any).__getValue(),
          y: (pan.y as any).__getValue(),
        });
        pan.setValue({ x: 0, y: 0 });
      },

      onPanResponderMove: (e, gestureState) => {
        dragDistance.current = Math.sqrt(gestureState.dx ** 2 + gestureState.dy ** 2);

        if (dragDistance.current > 10) {
          isDragging.current = true;
        }

        Animated.event(
          [null, { dx: pan.x, dy: pan.y }],
          { useNativeDriver: false }
        )(e, gestureState);
      },

      onPanResponderRelease: () => {
        pan.flattenOffset();

        let x = (pan.x as any).__getValue();
        let y = (pan.y as any).__getValue();

        x = Math.max(8, Math.min(x, SCREEN_WIDTH - 56));
        y = Math.max(48, Math.min(y, SCREEN_HEIGHT - 100));

        if (x < SCREEN_WIDTH / 2) {
          x = 8;
        } else {
          x = SCREEN_WIDTH - 56;
        }

        Animated.spring(pan, {
          toValue: { x, y },
          useNativeDriver: false,
          friction: 7,
        }).start();

        if (!isDragging.current) {
          setVisible(true);
        }
      },
    })
  ).current;

  return (
    <>
      <Animated.View
        style={[
          styles.fabContainer,
          {
            transform: pan.getTranslateTransform(),
          },
        ]}
        {...panResponder.panHandlers}
      >
        <View style={[styles.fab, { backgroundColor: colors.primary }]}>
          <Ionicons name="color-palette" size={24} color="#fff" />
        </View>
      </Animated.View>

      <ThemeSelector visible={visible} onClose={() => setVisible(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  fabContainer: {
    position: "absolute",
    zIndex: 9999,
    elevation: 10,
  },
  fab: {
    borderRadius: 28,
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
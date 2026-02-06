import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/contexts/ThemeContext';
import { THEME_METADATA } from '@/constants/colors';
import * as Haptics from 'expo-haptics';

interface ThemeSelectorProps {
  visible: boolean;
  onClose: () => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ visible, onClose }) => {
  const { currentTheme, currentMode, colors, setTheme, toggleMode } = useTheme();


  const handleThemeSelect = async (themeName: string) => {
    console.log('✅ Theme selected:', themeName);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await setTheme(themeName as any);
    onClose();
  };

  const handleModeToggle = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await toggleMode();
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={[styles.container, { backgroundColor: colors.background, maxHeight: '100%', minHeight: 520 }]}
          onPress={e => e.stopPropagation()}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Choose Your Theme</Text>
            <Text style={[styles.subtitle, { color: colors.textLight }]}>Personalize your cooking experience</Text>
          </View>

          {/* Mode Toggle */}
          <View style={[styles.modeContainer, { backgroundColor: colors.card }]}> 
            <View style={styles.modeRow}>
              <Ionicons 
                name={currentMode === 'light' ? 'sunny' : 'moon'} 
                size={24} 
                color={colors.primary} 
              />
              <Text style={[styles.modeText, { color: colors.text }]}> 
                {currentMode === 'light' ? 'Light Mode' : 'Dark Mode'}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.modeToggle, { backgroundColor: colors.card }]}
              onPress={handleModeToggle}
            >
              <Ionicons 
                name={currentMode === 'light' ? 'moon' : 'sunny'} 
                size={20} 
                color={colors.primary} 
              />
            </TouchableOpacity>
          </View>

          {/* Themes Grid */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Available Themes ({Object.keys(THEME_METADATA).length})
          </Text>
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.grid}
            showsVerticalScrollIndicator={true}
          >
            {Object.entries(THEME_METADATA).map(([themeName, meta]) => {
              const previewcolors = [
                meta.light.primary, 
                meta.light.primaryLight, 
                meta.light.primaryDark
              ];
              const isSelected = currentTheme === themeName;
              return (
                <TouchableOpacity
                  key={themeName}
                  style={[
                    styles.themeCard,
                    { 
                      backgroundColor: colors.card,
                      borderWidth: 2,
                      borderColor: isSelected ? colors.primary : colors.border
                    },
                  ]}
                  onPress={() => handleThemeSelect(themeName)}
                  activeOpacity={0.8}
                >
                  {/* Preview colors */}
                  <View style={styles.themePreviewRow}>
                    {previewcolors.map((color, idx) => (
                      <View 
                        key={idx} 
                        style={[styles.themePreviewBlock, { backgroundColor: color }]} 
                      />
                    ))}
                  </View>
                  {/* Theme info */}
                  <View style={styles.themeInfo}>
                    <Text style={styles.themeIcon}>{meta.icon}</Text>
                    <Text style={[styles.themeName, { color: colors.text }]}>{meta.name}</Text>
                    <Text style={[styles.themeDescription, { color: colors.textLight }]}>{meta.description}</Text>
                  </View>
                  {/* Selected badge */}
                  {isSelected && (
                    <View style={[
                      styles.selectedBadge, 
                      { backgroundColor: colors.primary, borderColor: colors.primary }
                    ]}> 
                      <Ionicons name="checkmark" size={16} color="#fff" />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Close button */}
          <TouchableOpacity
            style={[styles.closeButton, { backgroundColor: colors.card, marginTop: 16 }]}
            onPress={onClose}
          >
            <Text style={[styles.closeButtonText, { color: colors.text }]}>Close</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 16,
  },
  container: {
    width: '100%',
    maxWidth: 500,
    maxHeight: '100%', 
    minHeight: 520,    
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  modeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  modeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  modeText: {
    fontSize: 16,
    fontWeight: '600',
  },
  modeToggle: {
    padding: 8,
    borderRadius: 20,
  },
  scrollView: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 16,
  },
  themeCard: {
    width: '48%',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  themePreviewRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 4,
    height: 24,
  },
  themePreviewBlock: {
    flex: 1,
    borderRadius: 6,
  },
  themeInfo: {
    alignItems: 'center',
  },
  themeIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  themeName: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  themeDescription: {
    fontSize: 11,
    textAlign: 'center',
  },
  selectedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  closeButton: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ThemeSelector;
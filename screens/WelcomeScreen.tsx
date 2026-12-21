import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Modal,
  Dimensions,
  Platform,
} from 'react-native';
import {
  ArrowRight,
  Sparkles,
  Languages,
  BookOpen,
  Award,
  TrendingUp,
  X,
  Volume2,
  CheckCircle2,
} from 'lucide-react-native';

import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { radii } from '../theme/radii';
import {
  BrandLogo,
  VoiceOrb,
  PrimaryButton,
  VoiceState,
} from '../components';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface WelcomeScreenProps {
  onStartJourney: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartJourney,
}) => {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [selectedLanguage, setSelectedLanguage] = useState<'hi' | 'en'>('hi');
  const [showHowItWorks, setShowHowItWorks] = useState<boolean>(false);

  const handleVoiceOrbPress = () => {
    const states: VoiceState[] = ['idle', 'listening', 'thinking', 'responding'];
    const nextIndex = (states.indexOf(voiceState) + 1) % states.length;
    setVoiceState(states[nextIndex]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF8" />

      <View style={styles.page}>
        <View style={styles.topBar}>
          <BrandLogo size="md" showTagline={false} />
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setSelectedLanguage(l => (l === 'hi' ? 'en' : 'hi'))}
            style={styles.langPill}
            accessibilityRole="button"
            accessibilityLabel="Switch language between Hindi and English"
          >
            <Languages size={15} color={colors.navy[700]} />
            <Text style={styles.langText}>
              {selectedLanguage === 'hi' ? 'हिन्दी • Eng' : 'Eng • हिन्दी'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.eyebrow}>PROTOTYPE PREVIEW · SAMPLE DATA</Text>
          <Text style={styles.headline}>
            {selectedLanguage === 'hi' ? (
              <>
                <Text style={styles.headlineDark}>अपनी आवाज़ से पाएं </Text>
                <Text style={styles.headlineHighlight}>सच्चा हुनर</Text>
                <Text style={styles.headlineDark}> और नया मुकाम</Text>
              </>
            ) : (
              <>
                <Text style={styles.headlineDark}>Turn your </Text>
                <Text style={styles.headlineHighlight}>voice</Text>
                <Text style={styles.headlineDark}> into opportunity</Text>
              </>
            )}
          </Text>
          <Text style={styles.supportingText}>
            Discover skills, training and local opportunities with Aajeevika Saathi.
          </Text>

          <View style={styles.voiceArea}>
            <VoiceOrb
              state={voiceState}
              onPress={handleVoiceOrbPress}
              size={154}
              showStatusLabel={false}
            />
            <Text style={styles.voiceLabel}>
              {voiceState === 'idle' ? 'Tap the microphone to try voice mode' : 'Voice mode preview'}
            </Text>
          </View>
        </View>

        <View style={styles.actionBlock}>
          <PrimaryButton
            label="Start Your Journey"
            onPress={onStartJourney}
            icon={<ArrowRight size={19} color="#FFFFFF" strokeWidth={2.4} />}
            style={styles.primaryBtn}
          />
          <TouchableOpacity
            style={styles.howLink}
            activeOpacity={0.7}
            onPress={() => setShowHowItWorks(true)}
            accessibilityRole="button"
          >
            <BookOpen size={15} color={colors.navy[700]} />
            <Text style={styles.howLinkText}>How it works</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal: "Explore How It Works" */}
      <Modal
        visible={showHowItWorks}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowHowItWorks(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>How Aajeevika Saathi Works</Text>
                <Text style={styles.modalSubtitle}>From Voice to Sustainable Livelihood</Text>
              </View>
              <TouchableOpacity
                onPress={() => setShowHowItWorks(false)}
                style={styles.closeBtn}
                accessibilityRole="button"
                accessibilityLabel="Close dialog"
              >
                <X size={20} color={colors.navy[700]} />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.modalScroll}
              showsVerticalScrollIndicator={false}
            >
              {/* Step 1 */}
              <View style={styles.modalStepCard}>
                <View style={[styles.modalStepBadge, { backgroundColor: colors.orange[100] }]}>
                  <Volume2 size={18} color={colors.orange[600]} />
                </View>
                <View style={styles.modalStepInfo}>
                <Text style={styles.modalStepHeading}>1. Voice interaction</Text>
                  <Text style={styles.modalStepText}>
                    The demo advances through sample voice states. It does not record or transcribe speech.
                  </Text>
                </View>
              </View>

              {/* Step 2 */}
              <View style={styles.modalStepCard}>
                <View style={[styles.modalStepBadge, { backgroundColor: colors.cyan[100] }]}>
                  <Sparkles size={18} color={colors.cyan[600]} />
                </View>
                <View style={styles.modalStepInfo}>
                <Text style={styles.modalStepHeading}>2. Sample profile</Text>
                  <Text style={styles.modalStepText}>
                    Example experience and goals help show how a future profile could be organized.
                  </Text>
                </View>
              </View>

              {/* Step 3 */}
              <View style={styles.modalStepCard}>
                <View style={[styles.modalStepBadge, { backgroundColor: colors.green[100] }]}>
                  <Award size={18} color={colors.green[600]} />
                </View>
                <View style={styles.modalStepInfo}>
                <Text style={styles.modalStepHeading}>3. Skills and training</Text>
                  <Text style={styles.modalStepText}>
                    Example pathways are shown for discussion. Qualifications and programme support are not verified.
                  </Text>
                </View>
              </View>

              {/* Step 4 */}
              <View style={styles.modalStepCard}>
                <View style={[styles.modalStepBadge, { backgroundColor: '#FEE2E2' }]}>
                  <TrendingUp size={18} color="#DC2626" />
                </View>
                <View style={styles.modalStepInfo}>
                <Text style={styles.modalStepHeading}>4. Opportunity roadmap</Text>
                  <Text style={styles.modalStepText}>
                    Sample listings illustrate possible next steps. No provider referral is connected.
                  </Text>
                </View>
              </View>

              <View style={styles.modalSuccessBanner}>
                <CheckCircle2 size={18} color={colors.green[600]} />
                <Text style={styles.modalSuccessText}>
                  Prototype screens use sample information and do not determine eligibility.
                </Text>
              </View>
            </ScrollView>

            <PrimaryButton
              label="Got It, Let's Begin"
              onPress={() => {
                setShowHowItWorks(false);
                onStartJourney();
              }}
              style={{ marginTop: spacing.md }}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface.background,
  },
  page: {
    flex: 1,
    paddingHorizontal: spacing.gutter,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: '#EFE8DA',
    shadowColor: '#102A43',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    gap: 6,
  },
  langText: {
    ...typography.caption,
    color: colors.navy[800],
    fontWeight: '700',
    fontSize: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  eyebrow: {
    ...typography.caption,
    color: colors.green[700],
    fontWeight: '800',
    fontSize: 10,
    letterSpacing: 1.1,
    marginBottom: spacing.xs,
  },
  headline: {
    ...typography.heroTitle,
    fontSize: SCREEN_WIDTH < 380 ? 25 : 30,
    lineHeight: SCREEN_WIDTH < 380 ? 33 : 38,
    letterSpacing: -0.6,
  },
  headlineDark: {
    color: colors.navy[900],
    fontWeight: '800',
  },
  headlineHighlight: {
    color: colors.orange[600],
    fontWeight: '800',
  },
  supportingText: {
    ...typography.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.navy[600],
    marginTop: spacing.sm,
    maxWidth: 360,
  },
  voiceArea: {
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  voiceLabel: {
    ...typography.caption,
    color: colors.navy[600],
    fontSize: 12,
    fontWeight: '600',
    marginTop: -spacing.xs,
  },
  actionBlock: {
    paddingTop: spacing.sm,
    gap: spacing.xs,
  },
  primaryBtn: {
    width: '100%',
  },
  howLink: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  howLinkText: {
    ...typography.caption,
    fontSize: 13,
    fontWeight: '700',
    color: colors.navy[700],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(16, 42, 67, 0.45)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFDF9',
    borderTopLeftRadius: radii['2xl'],
    borderTopRightRadius: radii['2xl'],
    paddingHorizontal: spacing.gutter,
    paddingTop: spacing.xl,
    paddingBottom: Platform.OS === 'ios' ? spacing['3xl'] : spacing.xl,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.base,
  },
  modalTitle: {
    ...typography.h2,
    fontSize: 20,
    color: colors.navy[900],
    fontWeight: '800',
  },
  modalSubtitle: {
    ...typography.caption,
    fontSize: 13,
    color: colors.navy[600],
    marginTop: 2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F0EBE1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalScroll: {
    marginVertical: spacing.xs,
  },
  modalStepCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#F0EAE0',
    marginBottom: spacing.sm,
  },
  modalStepBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  modalStepInfo: {
    flex: 1,
  },
  modalStepHeading: {
    ...typography.bodyEmphasized,
    fontSize: 14,
    color: colors.navy[900],
    marginBottom: 4,
  },
  modalStepText: {
    ...typography.bodySmall,
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.navy[600],
  },
  modalSuccessBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    padding: 12,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border.accentGreen,
    marginVertical: spacing.xs,
    gap: 8,
  },
  modalSuccessText: {
    ...typography.caption,
    color: colors.green[800],
    fontWeight: '600',
    flex: 1,
    fontSize: 12,
  },
});

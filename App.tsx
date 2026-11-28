import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { BackHandler, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { type Course, courses, sampleJobs } from './src/catalogue';
import { type Completion, initialiseProgress, readProgress, saveCompletion } from './src/progress';

const colours = {
  background: '#f5f5ec',
  surface: '#ffffff',
  ink: '#18332c',
  muted: '#4d6058',
  line: '#d6ded3',
  accent: '#d8f3a3',
  error: '#a52c2c',
};

const tabs = ['Learn', 'Jobs'] as const;
type Tab = (typeof tabs)[number];

function isComplete(progress: readonly Completion[], courseId: string, lessonId: string) {
  return progress.some((item) => item.courseId === courseId && item.lessonId === lessonId);
}

function Action({ label, onPress, disabled = false }: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.action, (pressed || disabled) && styles.dimmed]}
    >
      <Text style={styles.actionText}>{label}</Text>
    </Pressable>
  );
}

function CourseScreen({ course, progress, onBack, onComplete, saving }: {
  course: Course;
  progress: readonly Completion[];
  onBack: () => void;
  onComplete: (completion: Completion) => Promise<boolean>;
  saving: boolean;
}) {
  const [activeLesson, setActiveLesson] = useState(
    () => Math.max(0, course.lessons.findIndex((lesson) => !isComplete(progress, course.id, lesson.id))),
  );
  const [saveError, setSaveError] = useState(false);
  const lesson = course.lessons[activeLesson];
  const completed = isComplete(progress, course.id, lesson.id);
  const courseCompleted = course.lessons.every((entry) => isComplete(progress, course.id, entry.id));

  async function markComplete() {
    setSaveError(false);
    const didSave = await onComplete({ courseId: course.id, lessonId: lesson.id });
    setSaveError(!didSave);
  }

  return (
    <>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.back}>
        <Text style={styles.label}>‹ Back to catalogue</Text>
      </Pressable>
      <View style={styles.headingGroup}>
        <Text style={styles.label}>{course.category}</Text>
        <Text accessibilityRole="header" style={styles.title}>{course.title}</Text>
        {courseCompleted && <Text style={styles.badge}>Course complete</Text>}
      </View>
      <View style={styles.lessonPicker}>
        {course.lessons.map((entry, index) => (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: index === activeLesson }}
            key={entry.id}
            onPress={() => {
              setActiveLesson(index);
              setSaveError(false);
            }}
            disabled={saving}
            style={[styles.lessonChoice, index === activeLesson && styles.selectedLesson]}
          >
            <Text style={styles.label}>Lesson {index + 1}{isComplete(progress, course.id, entry.id) ? ' · Done' : ''}</Text>
            <Text style={styles.body}>{entry.title}</Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>{lesson.minutes} min · Offline lesson</Text>
        <Text accessibilityRole="header" style={styles.cardTitle}>{lesson.title}</Text>
        {lesson.steps.map((step) => <Text key={step} style={styles.body}>{step}</Text>)}
        {saveError && (
          <Text accessibilityRole="alert" style={styles.error}>Progress could not be saved. Try again.</Text>
        )}
        {completed ? (
          <Text accessibilityLiveRegion="polite" style={styles.badge}>Lesson complete</Text>
        ) : (
          <Action label={saving ? 'Saving…' : 'Mark lesson complete'} onPress={markComplete} disabled={saving} />
        )}
      </View>
    </>
  );
}

function LearningApp() {
  const database = useSQLiteContext();
  const [tab, setTab] = useState<Tab>('Learn');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [progress, setProgress] = useState<Completion[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    readProgress(database).then(
      (records) => { if (!cancelled) setProgress(records); },
      () => { if (!cancelled) setLoadError(true); },
    );

    return () => { cancelled = true; };
  }, [database, loadAttempt]);

  useEffect(() => {
    if (!activeCourse) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setActiveCourse(null);
      return true;
    });
    return () => subscription.remove();
  }, [activeCourse]);

  function openCourse(course: Course) {
    setTab('Learn');
    setActiveCourse(course);
  }

  async function completeLesson(completion: Completion) {
    setSaving(true);
    try {
      await saveCompletion(database, completion);
      setProgress((current) => isComplete(current ?? [], completion.courseId, completion.lessonId)
        ? current
        : [...(current ?? []), completion]);
      return true;
    } catch {
      return false;
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <View style={styles.brandBar}>
        <Text style={styles.brand}>TeachMe <Text style={styles.brandAccent}>HireMe</Text></Text>
      </View>
      <ScrollView key={activeCourse?.id ?? tab} contentContainerStyle={styles.content}>
        {loadError && (
          <View style={styles.card}>
            <Text accessibilityRole="alert" style={styles.error}>Saved progress could not be opened.</Text>
            <Action label="Try again" onPress={() => {
              setLoadError(false);
              setLoadAttempt((attempt) => attempt + 1);
            }} />
          </View>
        )}
        {!loadError && progress === null && <Text style={styles.body}>Loading your progress…</Text>}
        {progress && activeCourse && (
          <CourseScreen
            course={activeCourse}
            progress={progress}
            onBack={() => setActiveCourse(null)}
            onComplete={completeLesson}
            saving={saving}
          />
        )}
        {progress && !activeCourse && tab === 'Learn' && (
          <>
            <View style={styles.hero}>
              <Text accessibilityRole="header" style={styles.heroTitle}>Learn a skill</Text>
              <Text style={styles.heroText}>Take short lessons offline and build skills for local jobs.</Text>
            </View>
            <Text accessibilityRole="header" style={styles.sectionTitle}>Course catalogue</Text>
            {courses.map((course) => {
              const done = course.lessons.filter((lesson) => isComplete(progress, course.id, lesson.id)).length;
              return (
                <Pressable
                  accessibilityRole="button"
                  key={course.id}
                  onPress={() => openCourse(course)}
                  style={({ pressed }) => [styles.card, pressed && styles.dimmed]}
                >
                  <Text style={styles.label}>{course.category}</Text>
                  <Text style={styles.cardTitle}>{course.title}</Text>
                  <Text style={styles.body}>{course.summary}</Text>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${done / course.lessons.length * 100}%` }]} />
                  </View>
                  <Text style={styles.label}>{done} of {course.lessons.length} lessons complete</Text>
                </Pressable>
              );
            })}
          </>
        )}
        {progress && tab === 'Jobs' && (
          <>
            <View style={styles.headingGroup}>
              <Text accessibilityRole="header" style={styles.title}>Jobs preview</Text>
              <Text style={styles.body}>These sample jobs show how a course can qualify you for local work.</Text>
            </View>
            {sampleJobs.map((job) => {
              const course = courses.find((entry) => entry.id === job.courseId);
              if (!course) return null;
              const eligible = course.lessons.every((lesson) => isComplete(progress, course.id, lesson.id));
              return (
                <View key={job.courseId} style={styles.card}>
                  <Text style={styles.label}>{job.area}</Text>
                  <Text style={styles.cardTitle}>{job.title}</Text>
                  {eligible ? <Text style={styles.badge}>Course requirement met</Text> : (
                    <>
                      <Text style={styles.body}>Required course · {course.title}</Text>
                      <Action label="View course" onPress={() => openCourse(course)} />
                    </>
                  )}
                </View>
              );
            })}
          </>
        )}
      </ScrollView>
      <View accessibilityRole="tablist" style={styles.tabs}>
        {tabs.map((item) => (
          <Pressable
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === item }}
            key={item}
            onPress={() => {
              setActiveCourse(null);
              setTab(item);
            }}
            style={[styles.tab, tab === item && styles.activeTab]}
          >
            <Text style={styles.label}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </>
  );
}

export default function App() {
  const [databaseError, setDatabaseError] = useState(false);
  const [openAttempt, setOpenAttempt] = useState(0);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="dark-content" />
        {databaseError ? (
          <View style={styles.content}>
            <Text accessibilityRole="alert" style={styles.error}>The course progress database could not be opened.</Text>
            <Action label="Try again" onPress={() => {
              setDatabaseError(false);
              setOpenAttempt((attempt) => attempt + 1);
            }} />
          </View>
        ) : (
          <SQLiteProvider key={openAttempt} databaseName="teachme.db" onInit={initialiseProgress} onError={() => setDatabaseError(true)}>
            <LearningApp />
          </SQLiteProvider>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colours.background },
  brandBar: { paddingHorizontal: 22, paddingVertical: 14, borderBottomWidth: 1, borderColor: colours.line },
  brand: { color: colours.ink, fontSize: 21, fontWeight: '800', letterSpacing: -0.65 },
  brandAccent: { color: '#427044' },
  content: { padding: 20, paddingBottom: 28, gap: 16 },
  hero: { backgroundColor: colours.ink, borderRadius: 24, padding: 24, gap: 8 },
  heroTitle: { color: colours.accent, fontSize: 40, fontWeight: '800', letterSpacing: -1.8 },
  heroText: { color: colours.surface, fontSize: 17, lineHeight: 24 },
  headingGroup: { gap: 8 },
  title: { color: colours.ink, fontSize: 33, fontWeight: '800', letterSpacing: -1 },
  sectionTitle: { color: colours.ink, fontSize: 23, fontWeight: '800' },
  card: { backgroundColor: colours.surface, borderColor: colours.line, borderWidth: 1, borderRadius: 18, padding: 18, gap: 9 },
  cardTitle: { color: colours.ink, fontSize: 21, fontWeight: '700', letterSpacing: -0.3 },
  body: { color: colours.muted, fontSize: 16, lineHeight: 23 },
  label: { color: colours.ink, fontSize: 14, fontWeight: '700' },
  progressTrack: { backgroundColor: colours.line, height: 5, borderRadius: 4, marginTop: 3, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#427044' },
  back: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  lessonPicker: { gap: 8 },
  lessonChoice: { padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colours.line, gap: 4 },
  selectedLesson: { backgroundColor: colours.accent, borderColor: colours.ink },
  badge: { alignSelf: 'flex-start', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, backgroundColor: colours.accent, color: colours.ink, fontWeight: '700' },
  action: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', borderRadius: 10, backgroundColor: colours.ink, paddingHorizontal: 14 },
  actionText: { color: colours.surface, fontSize: 15, fontWeight: '700' },
  dimmed: { opacity: 0.68 },
  error: { color: colours.error, fontSize: 16, lineHeight: 23 },
  tabs: { flexDirection: 'row', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8, gap: 8, borderTopWidth: 1, borderColor: colours.line },
  tab: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: colours.accent },
});

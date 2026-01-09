# React Navigation Setup

Aplikasi ini sekarang menggunakan **React Navigation** (bukan Expo Router).

## Struktur

```
apps/mobile/
├── index.js                    # Entry point
├── App.tsx                     # Root component
├── src/
│   ├── navigation/
│   │   └── RootNavigator.tsx  # Stack + Tab navigators
│   └── screens/
│       ├── HomeScreen.tsx
│       ├── ExploreScreen.tsx
│       └── ModalScreen.tsx
```

## Navigasi Programmatic

### Navigate ke screen lain:

```tsx
import { useNavigation } from "@react-navigation/native";

const navigation = useNavigation();

// Navigate to modal
navigation.navigate("Modal");

// Go back
navigation.goBack();
```

### Akses route params:

```tsx
import { useRoute } from "@react-navigation/native";

const route = useRoute();
const { userId } = route.params;
```

## Menambah Screen Baru

1. **Buat screen** di `src/screens/NewScreen.tsx`
2. **Import** di `RootNavigator.tsx`
3. **Tambahkan** ke navigator:

```tsx
// Di TabNavigator untuk bottom tabs
<Tab.Screen name="New" component={NewScreen} />

// Atau di RootNavigator untuk modal/stack
<Stack.Screen name="New" component={NewScreen} />
```

4. **Update types**:

```tsx
export type TabParamList = {
  Home: undefined;
  Explore: undefined;
  New: undefined; // ← tambahkan ini
};
```

## Navigasi dengan Params

```tsx
// Navigate dengan params
navigation.navigate("Detail", { id: 123 });

// Di DetailScreen
const route = useRoute<RouteProp<RootStackParamList, "Detail">>();
const { id } = route.params;
```

## Setup Lainnya

- **Theme**: ThemeProvider dengan light/dark mode
- **Tamagui**: UI library terpasang
- **StatusBar**: Auto adjust dengan theme

## Dokumentasi

- [React Navigation Docs](https://reactnavigation.org/)
- [Stack Navigator](https://reactnavigation.org/docs/stack-navigator)
- [Bottom Tabs](https://reactnavigation.org/docs/bottom-tab-navigator)

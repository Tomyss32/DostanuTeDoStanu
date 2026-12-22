import type { StyleProp, ViewStyle } from 'react-native';
import MapView from 'react-native-maps';

type AppMapProps = {
  style?: StyleProp<ViewStyle>;
};

export default function AppMap({ style }: AppMapProps) {
  return (
    <MapView
      style={style}
      initialRegion={{
        latitude: 49.8175,
        longitude: 15.473,
        latitudeDelta: 1.8,
        longitudeDelta: 1.8,
      }}
    />
  );
}
import {
  Pressable,
  Text,
  ImageSourcePropType,
  Image,
  PressableProps,
} from "react-native";

interface IconButtonProps extends Omit<PressableProps, "onPress"> {
  label: string;
  onPress: () => void;
  image?: ImageSourcePropType;
  icon?: React.ReactNode;
}

export function IconButton({
  label,
  onPress,
  icon,
  image,
  ...props
}: IconButtonProps) {
  return (
    <Pressable onPress={onPress} {...props}>
      {image && <Image source={image} className="w-10 h-10 mb-2" />}
      {icon}
      <Text className="text-sm font-medium text-center">{label}</Text>
    </Pressable>
  );
}

import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  StyleSheet,
  View,
} from "react-native";
import Animated, {
  clamp,
  FadeIn,
  FadeOut,
  interpolate,
  interpolateColor,
  runOnJS,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import image1 from "../assets/images/image1.jpg";
import image2 from "../assets/images/image2.jpg";
import image3 from "../assets/images/image3.jpg";
import image4 from "../assets/images/image4.jpg";
import image5 from "../assets/images/image5.jpg";
import image6 from "../assets/images/image6.jpg";
import image7 from "../assets/images/image7.jpg";
import image8 from "../assets/images/image8.jpg";
import image9 from "../assets/images/image9.jpg";

const images: ImageSourcePropType[] = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
];
const { width } = Dimensions.get("screen");
const _itemSize = width * 0.24;
const _spacing = 12;
const _itemTotalSize = _itemSize + _spacing;
const CarouselItem = ({
  image,
  index,
  scrollX,
}: {
  image: ImageSourcePropType;
  index: number;
  scrollX: SharedValue<number>;
}) => {
  const stylez = useAnimatedStyle(() => {
    return {
      borderWidth: 4,
      borderColor: interpolateColor(
        scrollX.value,
        [index - 1, index, index + 1],
        ["transparent", "white", "transparent"],
      ),
      transform: [
        {
          translateY: interpolate(
            scrollX.value,
            [index - 1, index, index + 1],
            [_itemSize / 3, 0, _itemSize / 3],
          ),
        },
      ],
    };
  });
  return (
    <Animated.View style={[stylez, { borderRadius: _itemSize / 2 }]}>
      <Image
        style={{
          height: _itemSize,
          width: _itemSize,
          borderRadius: _itemSize / 2,
        }}
        source={image}
      />
    </Animated.View>
  );
};

const index = () => {
  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = clamp(
      0,
      e.contentOffset.x / _itemTotalSize,
      images.length - 1,
    );
    const newActiveIndex = Math.round(scrollX.value);

    if (activeIndex != newActiveIndex) {
      runOnJS(setActiveIndex)(newActiveIndex);
      console.log(activeIndex);
    }
  });
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "#000",
      }}
    >
      <View style={StyleSheet.absoluteFill}>
        <Animated.Image
          entering={FadeIn.duration(500)}
          exiting={FadeOut.duration(500)}
          key={`image-${activeIndex}`}
          source={images[activeIndex]}
          style={{ height: "100%", width: "100%" }}
        />
      </View>
      <Animated.FlatList
        style={{
          flexGrow: 0,
          paddingBottom: _itemSize,
        }}
        contentContainerStyle={{
          gap: _spacing,
          paddingHorizontal: (width - _itemSize) / 2,
        }}
        data={images}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item, index }) => (
          <CarouselItem image={item} index={index} scrollX={scrollX} />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        snapToInterval={_itemTotalSize}
        decelerationRate={"fast"}
      />
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  item: {},
});

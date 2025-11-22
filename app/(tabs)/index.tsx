import React, { useEffect, useState } from 'react';
import { 
  View, 
  ActivityIndicator, 
  Image, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  Text,
  SafeAreaView 
} from 'react-native';
import Gallery from 'react-native-awesome-gallery';
import { FlatGrid } from 'react-native-super-grid'; // <--- Imported the library

export default function HomePage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // null = Grid View, Number = Full Screen View
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const loadDummyImages = async () => {
      const dummyImages = new Array(30).fill(null).map((_, index) => {
        // Using picsum with ID ensures unique images
        return `https://picsum.photos/id/${index + 15}/600/600`;
      });
      setImages(dummyImages);
      setLoading(false);
    };
    loadDummyImages();
  }, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  // --- MODE 1: FULL SCREEN GALLERY (SWIPER) ---
  if (selectedIndex !== null) {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        
        <Gallery
          data={images}
          initialIndex={selectedIndex} 
          onSwipeToClose={() => setSelectedIndex(null)}
          renderItem={({ item }) => (
            <Image 
              source={{ uri: item }} 
              style={styles.fullscreenImage} 
              resizeMode="contain" 
            />
          )}
        />

        <TouchableOpacity 
          style={styles.closeButton} 
          onPress={() => setSelectedIndex(null)}
        >
          <Text style={styles.closeText}>✕ Close</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // --- MODE 2: SUPER GRID ---
  return (
    <SafeAreaView style={styles.gridContainer}>
      <StatusBar barStyle="dark-content" hidden={false} />
      <Text style={styles.header}>Super Grid Gallery</Text>
      
      <FlatGrid
        itemDimension={130} // The minimum size of one item (the library calculates columns automatically)
        data={images}
        style={styles.gridView}
        spacing={10} // The gap between images
        renderItem={({ item, index }) => (
          <TouchableOpacity 
            style={styles.itemContainer}
            onPress={() => setSelectedIndex(index)}
          >
            <Image 
              source={{ uri: item }} 
              style={styles.thumbnail} 
              resizeMode="cover" 
            />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // --- Full Screen Styles ---
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  fullscreenImage: {
    width: '100%', 
    height: '100%'
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  closeText: {
    color: 'white',
    fontWeight: 'bold',
  },

  // --- Super Grid Styles ---
  gridContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  gridView: {
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 5
  },
  itemContainer: {
    justifyContent: 'flex-end',
    borderRadius: 5,
    padding: 0, // Removes default padding inside the item
    height: 150, // You must set a fixed height
    overflow: 'hidden', // Rounds the corners of the image
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
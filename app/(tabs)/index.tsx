import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Fontisto } from '@expo/vector-icons';
import Header from '../components/header';
import Category from '../components/category';
import ProductCard from '../components/ProductCard';

const categories = ['Trending Now', 'All', 'New', 'Mens', 'Womens'];

const productData: {
  title: string;
  price: string;
  image: ImageSourcePropType;
}[] = [
  {
    title: 'Jacket Jeans',
    price: '$45.9',
    image: require('../../assets/images/shirt5.jpeg'),
  },
  {
    title: 'Red Hoodie',
    price: '$39.0',
    image: require('../../assets/images/shirt2.jpeg'),
  },
  {
    title: 'Classic Shirt',
    price: '$29.9',
    image: require('../../assets/images/shirt3.jpeg'),
  },
  {
    title: 'Denim Jacket',
    price: '$50.0',
    image: require('../../assets/images/shirt4.jpeg'),
  },
];

const HomeScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Trending Now');

  return (
    <SafeAreaView style={styles.container} edges={[ 'left', 'right','top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        <Header />

        <Text style={styles.title}>Match Your Style</Text>

        <View style={styles.inputContainer}>
          <Fontisto name="search" size={20} color="#C0C0C0" />
          <TextInput
            style={styles.input}
            placeholder="Search"
            placeholderTextColor="grey"
          />
        </View>

        <FlatList
          data={categories}
          renderItem={({ item }) => (
            <Category
              item={item}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          )}
          keyExtractor={(item) => item}
          horizontal
          contentContainerStyle={styles.categoryList}
          showsHorizontalScrollIndicator={false}
        />

        <View style={styles.productsWrapper}>
          {productData.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              price={product.price}
              image={product.image}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop : 20,
    backgroundColor: '#FDF0F3',
    paddingHorizontal: 12,
  },
  title: {
    fontSize: 28,
    color: '#000000',
    marginTop: 20,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 16,
  },
  input: {
    fontSize: 16,
    marginLeft: 10,
    flex: 1,
    color: 'black',
  },
  categoryList: {
    marginTop: 20,
    paddingLeft: 2,
  },
  productsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 15,
  },
});

import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';

type ProductCardProps = {
  title: string;
  price: string;
  image: any; 
};

const ProductCard: React.FC<ProductCardProps> = ({ title, price, image }) => {
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.img} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>{price}</Text>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    height: 300,
    width: '48%',
    overflow: 'hidden',
  },
  img: {
    height: 250,
    resizeMode: 'cover',
    width: '100%',
    borderRadius: 15,
  },
  title: {
    fontSize: 19,
    fontWeight: '400',
  },
  price: {
    fontSize: 16,
    color: 'grey',
  },
});

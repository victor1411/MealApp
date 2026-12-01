import {View, FlatList, StyleSheet} from 'react-native'

import MealItem from './MealItem'

function MealList({items}) {
    function renderMealItem(itemData) {
    const item = itemData.item;

    const mealItemProps = {
        id: item.id,
        title: item.title,
        imageUrl:item.imageUrl,
        affordability: item.affordability,
        complexity: item.complexity,
        duration: item.duration,
    };
        /* this ... is a spread operator you telling the
        mealItemProps object to open and dump each key as a 
        separate prop  */
        return  <MealItem  {...mealItemProps}/>;
    }

    return(
        <View style ={styles.container}>
            <FlatList 
            data={items} 
            keyExtractor={(item) => item.id} 
            renderItem= {renderMealItem}
            />
        </View>
    )

}


export default MealList;


const styles = StyleSheet.create({
    container: {
        flex: 1, //take all the avaiable space
        padding:16
    },
})
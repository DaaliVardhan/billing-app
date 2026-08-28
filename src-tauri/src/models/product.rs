mod Product;

struct Product {
    id: i64,
    name: string,
    completed: bool,
}


struct ProductList {
    items: Vec<Product>,
}


impl ProductList {
    fn new(name: String) -> Product {
        Product {
            name,
            items: Vec::new(),
        }
    }

    fn add(&mut self, item_name: String) {
        let next_id = self.items.len() as i64;
        let product = Product {
            id: next_id,
            name: item_name,
            completed: false,
        }

        self.items.push(product);
        println!("Added new Item: {}: {}", next_id, item_name);
    }

    fn get(&self) {
        return self.items;
    }
}
class Address {
    street: string;
    number: number;
    city: string;
    state: string;

    constructor(street: string, number: number, city: string, state: string) {
        this.street = street;
        this.number = number;
        this.city = city;
        this.state = state;
    }
}

class Phone {
    ddd: string;
    number: number;
    type: string;

    constructor(ddd: string, number: number, type: string;) {
        this.ddd = ddd;
        this.number = number;
        this.type = type;
    }
}

class Product {
    code: number;
    description: string;
    value: number;

    constructor(code: number, description: string, value: number) {
        this.code = code;
        this.description = description;
        this.value = value;
    }
}

class Customer {
    name: string;
    cpf: string;
    birthDate: number;
    gender: string;
    address: Address;
    phones: Phone[];

    constructor(name: string, cpf: string, birthDate: number, gender: string, address: Address, phones: Phone[]) {
        this.name = name;
        this.cpf = cpf;
        this.birthDate = birthDate;
        this.gender = gender;
        this address = address;
        this phones = phones;
    }
}

class Sale {
    code: number;
    date: number;
    customer: Customer;
    products: Product[];

    constructor(code: number, date: number, customer: Customer, products: Product[]) {
        this.code = code;
        this.date = date;
        this.customer = customer;
        this.products = products;
    }

    calculateTotal(): number {
        let total: number = 0;
        for(let i = 0; i < this.products.length; i++) {
            total += this.products[i].value;
        }
        return total;
    }
}

class Main{
    public static main(): void {
        const customerAddress = new Address(
            "Saldanha",
            3141,
            "Guarapuava",
            "PR"
        );

        const phone1 = new Phone("42", 999999999, "Mobile");
        const phone2 = new Phone("42", 33333333, "Home");
        const customerPhones: Phone[] = [phone1, phone2];

        const customer1 = new Customer(
            "Rafael Larotonda", 
            "123.456.789-00", 
            27122005, 
            "Male", 
            customerAddress, 
            customerPhones
        );

        const product1 = new Product(101, "Mechanical Keyboard", 350.00);
        const product2 = new Product(102, "Gaming Mouse", 150.00);
        const productList: Product[] = [product1, product2];
    
        const currentSale = new Sale(
            5001,       
            25032026,   
            customer1, 
            productList
        );

        console.log("SALE RECEIPT");
        console.log(`Date: ${currentSale.date}`);
        console.log(`Customer: ${currentSale.customer.name}`);
        console.log(`Address: ${currentSale.customer.address.street}, ${currentSale.customer.address.number}<br>`);
        console.log("Items:");

        for (let i: number = 0; i < currentSale.products.length; i++) {
            const item = currentSale.products[i];
            console.log(`Item ${i + 1}: ${item.description} - $${item.value}`);
        }

        console.log(`TOTAL: $${currentSale.calculateTotal()}`);
    }
}
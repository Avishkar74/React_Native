export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number; // INR, shown with the rupee sign in the UI
  quantity: string;
  image: string;
};

// Temporary placeholder photos (picsum.photos).
const img = (seed: string) => `https://picsum.photos/seed/${seed}/300/300`;

export const products: Product[] = [
  { id: '1', categoryId: '1', name: 'Ruled Notebook A5', price: 60, quantity: '200 pages', image: img('campus-p1') },
  { id: '2', categoryId: '1', name: 'Gel Pen Pack', price: 50, quantity: 'Pack of 5', image: img('campus-p2') },
  { id: '3', categoryId: '1', name: 'Sticky Notes Set', price: 45, quantity: '4 colours, 100 sheets', image: img('campus-p3') },
  { id: '4', categoryId: '2', name: 'Peanut Chikki', price: 90, quantity: 'Pack of 6', image: img('campus-p4') },
  { id: '5', categoryId: '2', name: 'Roasted Makhana', price: 80, quantity: '100 g', image: img('campus-p5') },
  { id: '6', categoryId: '2', name: 'Oat Cookies', price: 70, quantity: 'Box of 10', image: img('campus-p6') },
  { id: '7', categoryId: '3', name: 'Scientific Calculator', price: 650, quantity: '1 piece', image: img('campus-p7') },
  { id: '8', categoryId: '3', name: 'Laptop Sleeve 14in', price: 499, quantity: '1 piece', image: img('campus-p8') },
  { id: '9', categoryId: '3', name: 'Desk Lamp LED', price: 799, quantity: '1 piece', image: img('campus-p9') },
  { id: '10', categoryId: '4', name: 'Steel Bottle', price: 350, quantity: '750 ml', image: img('campus-p10') },
  { id: '11', categoryId: '4', name: 'Sipper Bottle', price: 199, quantity: '600 ml', image: img('campus-p11') },
  { id: '12', categoryId: '4', name: 'Insulated Flask', price: 599, quantity: '500 ml', image: img('campus-p12') },
  { id: '13', categoryId: '5', name: 'Hostel Bedsheet', price: 450, quantity: 'Single, cotton', image: img('campus-p13') },
  { id: '14', categoryId: '5', name: 'Clip-on Fan', price: 699, quantity: '1 piece', image: img('campus-p14') },
  { id: '15', categoryId: '5', name: 'Storage Box', price: 320, quantity: '25 L', image: img('campus-p15') },
];

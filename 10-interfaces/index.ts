interface Book {
  id: string;
  title: string;
  subtitle?: string;
}

interface Ebook extends Book {
  sizeMb: number;
}

// A regular book uses the Book interface.
const paperback: Book = {
  id: 'book-001',
  title: 'The TypeScript Handbook',
  subtitle: 'A practical guide',
};

// An ebook extends Book, so it includes all Book properties plus sizeMb.
const ebook: Ebook = {
  id: 'ebook-001',
  title: 'Learning TypeScript',
  sizeMb: 12.5,
};

function describeBook(book: Book): string {
  const subtitle = book.subtitle ? `: ${book.subtitle}` : '';
  return `${book.title}${subtitle} (${book.id})`;
}

function describeEbook(book: Ebook): string {
  return `${describeBook(book)} — ${book.sizeMb} MB`;
}

console.log(describeBook(paperback));
console.log(describeEbook(ebook));

// Ebook is also assignable to Book because it extends the Book interface.
const library: Book[] = [paperback, ebook];
console.log(library);

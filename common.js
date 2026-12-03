var FINE_PER_DAY = 5;

function load(key) {
  return JSON.parse(localStorage.getItem(key));
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function dayFromNow(n) {
  return new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
}

function find(listName, id) {
  var list = load(listName);
  for (var i = 0; i < list.length; i++) {
    if (list[i].id == id) {
      return list[i];
    }
  }
  return null;
}

function bookTitle(bookId) {
  var book = find("books", bookId);
  if (book == null) {
    return "Deleted book";
  }
  return book.title;
}

function totalCount(bookId) {
  var copies = load("copies");
  var count = 0;
  for (var i = 0; i < copies.length; i++) {
    if (copies[i].bookId == bookId) {
      count++;
    }
  }
  return count;
}

function availableCount(bookId) {
  var copies = load("copies");
  var count = 0;
  for (var i = 0; i < copies.length; i++) {
    if (copies[i].bookId == bookId && copies[i].status == "available") {
      count++;
    }
  }
  return count;
}

function lateDays(loan) {
  var days = Math.floor(
    (new Date(dayFromNow(0)) - new Date(loan.dueDate)) / 86400000,
  );
  if (days < 0) {
    days = 0;
  }
  return days;
}

function logout() {
  localStorage.removeItem("user");
  location = "index.html";
}

function checkRole(role) {
  var user = load("user");
  if (user == null || user.role != role) {
    location = "index.html";
  }
}

function showMenu() {
  var user = load("user");
  var html = '<a href="index.html">Home</a><a href="catalog.html">Catalog</a>';
  if (user != null && user.role == "member") {
    html +=
      '<a href="member.html">My Loans</a><a href="history.html">History</a>';
  }
  if (user != null && user.role == "librarian") {
    html +=
      '<a href="librarian.html">Librarian</a><a href="return.html">Return Book</a>';
  }
  if (user != null) {
    html += '<a href="#" onclick="logout()">Logout (' + user.name + ")</a>";
  }
  document.getElementById("nav").innerHTML = html;
}

if (load("members") == null) {
  save("members", [
    {
      id: 1,
      name: "Ahmed Ali",
      email: "member@lib.com",
      password: "123",
      role: "member",
    },
    {
      id: 2,
      name: "Sara Hassan",
      email: "librarian@lib.com",
      password: "123",
      role: "librarian",
    },
  ]);
  save("books", [
    {
      id: 1,
      title: "Clean Code",
      author: "Robert C. Martin",
      category: "Computer Science",
    },
    {
      id: 2,
      title: "Design Patterns",
      author: "Erich Gamma",
      category: "Computer Science",
    },
    { id: 3, title: "1984", author: "George Orwell", category: "Fiction" },
    {
      id: 4,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      category: "Fiction",
    },
    {
      id: 5,
      title: "A Brief History of Time",
      author: "Stephen Hawking",
      category: "Science",
    },
    {
      id: 6,
      title: "The Selfish Gene",
      author: "Richard Dawkins",
      category: "Science",
    },
  ]);
  var copies = [];
  for (var b = 1; b <= 6; b++) {
    for (var i = 0; i < 3; i++) {
      copies.push({ id: copies.length + 1, bookId: b, status: "available" });
    }
  }
  copies[0].status = "borrowed";
  save("copies", copies);
  save("loans", [
    {
      id: 1,
      memberId: 1,
      bookId: 1,
      copyId: 1,
      status: "active",
      requestDate: dayFromNow(-20),
      borrowDate: dayFromNow(-17),
      dueDate: dayFromNow(-3),
    },
    {
      id: 2,
      memberId: 1,
      bookId: 2,
      copyId: null,
      status: "pending",
      requestDate: dayFromNow(0),
    },
  ]);
  save("fines", []);
}

showMenu();

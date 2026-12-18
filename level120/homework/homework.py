
# 2. Collection Types
# List - Ordered, changeable collection that allows duplicates.
# Tuple - Ordered, unchangeable collection that allows duplicates.
# Set - Unordered collection that does not allow duplicates.
# Dictionary - Stores data as key-value pairs.

# 3. Tuple
cities = ("თბილისი", "ბათუმი", "ქუთაისი", "რუსთავი")

# 3.1
print(cities[1])
print(cities[-1])

# 3.2
print("გორი" in cities)


# 4. Set
fruits = {"ვაშლი", "ბანანი", "ატამი", "მსხალი"}

# 4.1
fruits.add("კივი")

# 4.2
fruits.remove("ბანანი")

# 4.3
print(fruits)


# 5. Dictionary
car = {
    "brand": "BMW",
    "model": "M4",
    "year": 2020
}

# 5.1
print(car["brand"])

# 5.2
car["year"] = 2024

print(car)


# 6. List Comprehension
numbers = [i for i in range(1, 31) if i % 3 == 0]

print(numbers)

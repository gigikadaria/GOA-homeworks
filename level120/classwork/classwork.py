colors = ("წითელი", "მწვანე", "ლურჯი", "ყვითელი")


print(colors[0])
print(colors[-1])


print("მწვანე" in colors)



numbers = {1, 2, 3, 4, 5}


numbers.add(6)


numbers.remove(5)


print(numbers)



student = {
    "name": "გიგი",
    "age": 14,
    "grade": 90
}

print(student["name"])

student["grade"] = 95



even_numbers = [i for i in range(1, 35) if i % 2 == 0]

print(even_numbers)
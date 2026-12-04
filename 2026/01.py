input = """"""

# Create a dict with every key and its count as value
keycount = {}
for i, v in enumerate(input.split('\n')):
    keycount[v] = keycount.get(v, 0) + 1

top3 = list(keycount.items()).sort()

print(top3)

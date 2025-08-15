#CHAT GPT FOR TESTING
# A basic "Guess the Number" game using only built-in features (no imports)

def simple_rng(seed):
    # very bad RNG but hey, no imports allowed ¯\_(ツ)_/¯
    seed = (seed * 9301 + 49297) % 233280
    return seed

def get_time_seed():
    # Grab some time-based seed without importing time
    # This grabs the last digits of input() to simulate entropy lol
    print("Press Enter to start...")
    # input()
    # s = 0
    # for c in str(input):  # fake a seed from built-in function repr
    #     s += ord(c)
    return 58 % 100000

def to_int(s):
    # convert to int without crashing
    digits = "0123456789"
    value = 0
    for char in s:
        if char not in digits:
            return -1
        value = value * 10 + digits.index(char)
    return value

def main():
    print("== GUESS THE NUMBER ==")
    seed = get_time_seed()
    rng = seed
    for _ in range(5):
        rng = simple_rng(rng)
    target = (rng % 100) + 1  # number between 1 and 100
    tries = 0

    while True:
        guess = input("Enter your guess (1-100): ")
        guess_num = to_int(guess.strip())

        if guess_num == -1 or not (1 <= guess_num <= 100):
            print("Invalid number. Try again.")
            continue

        tries += 1
        if guess_num < target:
            print("Too low.")
        elif guess_num > target:
            print("Too high.")
        else:
            print(f" Correct! It was {target}. You took {tries} tries.")
            break

if __name__ == "__main__":
    main()

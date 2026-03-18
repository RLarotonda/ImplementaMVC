class Model:
    def __init__(self):
        self.num = 0
        self.res = ""

    def set_num(self, num):
        self.num = num

    def calcula(self):
        if self.num <= 1:
            return False
        for i in range(2, int(self.num/2) + 1):
            if self.num % i == 0:
                return False
        return True
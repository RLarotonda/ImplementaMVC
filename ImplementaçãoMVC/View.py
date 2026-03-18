class View:
    def get_num(self):
        return input("Qual número voce quer descobrir se é primo? ")

    def exibir_resultado(self, num, res):
        status = "é primo" if res else "não é primo"
        print(f"O número {num} {status}!")
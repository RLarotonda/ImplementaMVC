class Controller:
    def __init__(self, model, view):
        self.model = model
        self.view = view

    def trata_dados(self):
        num = float(self.view.get_num())
        self.model.set_num(num)
        res = self.model.calcula()

        self.view.exibir_resultado(self.model.num, res)
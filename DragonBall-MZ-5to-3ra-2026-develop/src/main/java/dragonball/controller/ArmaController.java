package dragonball.controller;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import dragonball.iservice.IArmaService;
import dragonball.entidades.Arma;

@RestController
@RequestMapping("/api/armas") 
public class ArmaController {
    @Autowired
    private IArmaService armaService;

    @GetMapping("/armas")
    public List<Arma> getAllArmas() {
        return armaService.findAllArmas();
    }

    @PostMapping("/armas")
    public Arma createArma(@RequestBody Arma arma) {
        return armaService.saveArma(arma);
    }
}

package dragonball.iservice;
import java.util.List;
import dragonball.entidades.Arma;

public interface IArmaService {
    List<Arma> findAllArmas();
    Arma saveArma(Arma arma);
}

package scheper.mateus.api.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(schema = User.BASE_SCHEMA, name = "rule")
public class Rule {

    public static final String CAN_DO_SOMETHING = "CAN_DO_SOMETHING"; // TODO implement rules later

    @Id
    @GeneratedValue(generator = "rule_id_seq", strategy = GenerationType.SEQUENCE)
    @SequenceGenerator(schema = User.BASE_SCHEMA, name = "rule_id_seq", sequenceName = User.BASE_SCHEMA + ".rule_id_seq", allocationSize = 1)
    private Long idRule;

    @Column(nullable = false, unique = true)
    private String name;

    private String description;
}
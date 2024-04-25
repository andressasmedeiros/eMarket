package scheper.mateus.api.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import scheper.mateus.api.entity.Rule;

import java.io.Serial;
import java.io.Serializable;

@Getter
@NoArgsConstructor
public class RuleDTO implements Serializable {

    @Serial
    private static final long serialVersionUID = -1L;

    private Long idRule;

    private String name;

    private String description;

    public RuleDTO(Rule rule) {
        this.idRule = rule.getIdRule();
        this.name = rule.getName();
        this.description = rule.getDescription();
    }
}

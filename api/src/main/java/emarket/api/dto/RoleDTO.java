package emarket.api.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import emarket.api.entity.Role;

import java.io.Serial;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

@Getter
@NoArgsConstructor
public class RoleDTO implements Serializable {

    @Serial
    private static final long serialVersionUID = -1L;

    private Long idRole;

    private String name;

    private String description;

    private List<RuleDTO> rules = new ArrayList<>();

    public RoleDTO(Role role) {
        this.idRole = role.getIdRole();
        this.name = role.getName();
        this.description = role.getDescription();
        this.rules = role.getRules()
                .stream()
                .map(RuleDTO::new)
                .toList();
    }
}

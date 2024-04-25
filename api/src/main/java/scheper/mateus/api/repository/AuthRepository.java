package scheper.mateus.api.repository;

import jakarta.persistence.NoResultException;

import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Repository;
import scheper.mateus.api.entity.User;

import java.util.Optional;

@Repository
public class AuthRepository extends BaseRepository {

    public Optional<User> findByEmail(String email) {
        if (StringUtils.isBlank(email)) {
            return Optional.empty();
        }

        try {
            return Optional.ofNullable(entityManager.createQuery("SELECT u " +
                            "FROM User u " +
                            "WHERE u.email = :email " +
                            "AND u.active", User.class)
                    .setParameter("email", email)
                    .getSingleResult());
        } catch (NoResultException e) {
            return Optional.empty();
        }
    }
}

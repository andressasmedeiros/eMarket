package scheper.mateus.api.exception;

import lombok.Getter;

import java.util.Collections;
import java.util.List;
import java.util.Objects;

@Getter
public class ApiErrors {

    private List<String> errors;

    public ApiErrors() {
    }

    public ApiErrors(List<String> errors) {
        this.errors = errors;
    }

    public ApiErrors(String errorMessage) {
        this.errors = Collections.singletonList(errorMessage);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        ApiErrors apiErrors = (ApiErrors) o;
        return apiErrors != null && Objects.equals(errors, apiErrors.errors);
    }

    @Override
    public int hashCode() {
        return Objects.hash(errors);
    }
}

package scheper.mateus.api.configuration;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationContext;
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;

@Component
public class StartupListener implements ApplicationListener<ContextRefreshedEvent> {

    Logger logger = LoggerFactory.getLogger(StartupListener.class);

    @Override
    public void onApplicationEvent(ContextRefreshedEvent event) {
        logEndpointsToConsole(event);
    }

    private void logEndpointsToConsole(ContextRefreshedEvent event) {
        logger.info("Endpoints:");
        ApplicationContext applicationContext = event.getApplicationContext();
        applicationContext.getBean(RequestMappingHandlerMapping.class).getHandlerMethods().keySet()
                .stream()
                .map(requestMappingInfo -> {
                    String method = requestMappingInfo.getMethodsCondition().getMethods().stream().findAny().map(Enum::name).orElse("");
                    String path = requestMappingInfo.getPathPatternsCondition() != null && !requestMappingInfo.getPathPatternsCondition().isEmptyPathMapping() ? requestMappingInfo.getPathPatternsCondition().getFirstPattern().getPatternString() : "";
                    return String.format("%s %s", path, method);
                })
                .sorted()
                .forEach(endpoint -> {
                    String[] pathAndMethod = endpoint.split(" ");
                    String path = pathAndMethod.length > 0 ? pathAndMethod[0] : "";
                    String method = pathAndMethod.length > 1 ? pathAndMethod[1] : "";
                    logger.info(String.format("%-7s %s", method, path));
                });
    }
}

var e=`package org.toolshed.loans;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

/** Holds and releases tools in the catalog service, which owns whether a tool is on the shelf. */
@Component
public class CatalogClient {
    public record Hold(String toolId, String category) {}
    record HoldRequest(String tool_id, String loan_ref) {}

    /** The tool is out on loan already, or does not exist. */
    public static class NotAvailable extends RuntimeException {
        NotAvailable(String why) { super(why); }
    }

    private final RestClient catalog;

    public CatalogClient(@Value("\${toolshed.catalog-url}") String catalogUrl) {
        this.catalog = RestClient.create(catalogUrl);
    }

    public Hold hold(String toolId, String loanRef) {
        try {
            var body = catalog.post().uri("/holds").body(new HoldRequest(toolId, loanRef)).retrieve().body(java.util.Map.class);
            return new Hold(toolId, String.valueOf(body.get("category")));
        } catch (HttpClientErrorException e) {
            if (e.getStatusCode() == HttpStatus.CONFLICT || e.getStatusCode() == HttpStatus.NOT_FOUND) throw new NotAvailable(e.getResponseBodyAsString());
            throw e;
        }
    }

    public void release(String toolId) {
        catalog.delete().uri("/holds/{toolId}", toolId).retrieve().toBodilessEntity();
    }
}
`;export{e as default};
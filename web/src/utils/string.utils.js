class StringUtils {
    static async toMessage(error) {
        if (error.code === 'ERR_NETWORK') {
            return "Network error.";
        }

        const request = error.request;
        const response = error.response;
        let errorData = response.data;

        if (this.isBlobError(request, errorData)) {
            return this.getBlobError(errorData);
        }

        if (errorData?.errors) {
            return errorData.errors?.map(error => error).join('\n') || errorData.message || errorData;
        }

        return "Network error.";
    }

    static async getBlobError(errorMessage) {
        const text = await errorMessage.text();
        errorMessage = errorMessage.type.toLowerCase().includes('json') ? JSON.parse(text) : text;
        return errorMessage.errors?.map(error => error).join('\r') || errorMessage.message || errorMessage;
    }

    static isBlobError(request, errorMessage) {
        return request.responseType === 'blob' && errorMessage instanceof Blob && errorMessage.type;
    }

    static parseJwt(token) {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            return null;
        }
    }

    static isBlank(str) {
        return (!str || /^\s*$/.test(str));
    }

    static short(str, length) {
        if (str?.length > length) {
            return str.substring(0, length) + "...";
        }
        return str;
    }

    static isEmail(str) {
        return /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g.test(str);
    }

    static getCurrentPath() {
        let path = window.location.pathname;
        if (!this.isBlank(window.location.search)) {
            path += window.location.search;
        }

        return path;
    }

    static getBreadCrumb(...item) {
        const items = [];
        item.forEach(item => {
            items.push({
                label: item.label,
                url: item.url
            });
        })
        return items;
    }

}

export default StringUtils;
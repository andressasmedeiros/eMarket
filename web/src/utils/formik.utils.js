class FormikUtils {

    static getFormErrorMessage(formik, name) {
        if (FormikUtils.isFieldInvalid(formik, name)) {
            return <small className="p-error">{formik.errors[name]}</small>;
        }
        return null;
    }

    static isFieldInvalid(formik, name) {
        if (!formik || !name) {
            return false;
        }
        return !!(formik.touched[name] && formik.errors[name]);
    }

    static isFieldListInvalid(formik, name) {
        return !!(formik.errors[name]);
    }
}

export default FormikUtils;

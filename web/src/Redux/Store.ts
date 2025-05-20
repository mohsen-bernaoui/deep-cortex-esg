import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import userReducer from "./User/User Slice";
import userInformationReducer from "./User/User Information Slice";
import companyReducer from "./Company/Company Slice";
import companyInformationReducer from "./Company/Company Information/Company Information Slice";
import joinRequestReducer from "./Company/Company Request/Join Request Slice";
import leaveRequestReducer from "./Company/Company Request/Leave Request Slice";
import ownerReducer from "./Company/Roles/Owner Slice";
import employeeReducer from "./Company/Roles/Employee Slice";
import verificationDocumentsReducer from "./Company/Documents/Verification Document Slice";
import esgDocumentReducer from "./Company/Documents/ESG Document Slice";
import environmentDocumentsReducer from "./Company/Documents/ESG/Environment Documents Slice";
import socialDocumentsReducer from "./Company/Documents/ESG/Social Documents Slice";
import governanceDocumentsReducer from "./Company/Documents/ESG/Governance Documents Slice";
import MetricsReducer from "./Company/Metrics/Metrics Slice";
import PromotionReducer from "./Company/Company Request/Promotion Request Slice";
import PermissionReducer from "./Company/Permission/Permissions Slice";
import environmentReducer from "./ESG Metrics/EnvironmentSlice";
import socialReducer from "./ESG Metrics/SocialSlice";
import governanceReducer from "./ESG Metrics/GovernanceSlice";
import esgMetricsReducer from "./ESG Metrics/ESGMetricsSlice";
export const store = configureStore({
    reducer: {
        User: userReducer,
        UserInformation: userInformationReducer,
        Company: companyReducer,
        CompanyInformation: companyInformationReducer,
        Owner: ownerReducer,
        Employee: employeeReducer,
        JoinRequest: joinRequestReducer,
        PromotionRequest: PromotionReducer,
        LeaveRequest: leaveRequestReducer,
        VerificationDocuments: verificationDocumentsReducer,
        ESGDocument: esgDocumentReducer,
        EnvironmentDocuments: environmentDocumentsReducer,
        SocialDocuments: socialDocumentsReducer,
        GovernanceDocuments: governanceDocumentsReducer,
        Metrics: MetricsReducer,
        Permissions: PermissionReducer,
        EnvironmentMetrics: environmentReducer,
        SocialMetrics: socialReducer,
        GovernanceMetrics: governanceReducer,
        EsgMetrics: esgMetricsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

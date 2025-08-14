"use client";
import React from 'react';
import { BreadCrumb } from '@/components/breadcrumb/BreadCrumb';
import { useParams } from 'next/navigation';
import dynamic from "next/dynamic";
import ClientLayout from "@/components/layouts/ClientLayout";
import ProjectV1Data from "@/jsonData/project/ProjectV1Data.json";

const ProjectDetails = () => {
    const params = useParams();
    const id = params?.id;

    let ProjectDetailsContent;

    switch (id) {
        case "1":
            ProjectDetailsContent = dynamic(() => import("@/components/project/ProjectDetailsContent1"));
            break;
        case "2":
            ProjectDetailsContent = dynamic(() => import("@/components/project/ProjectDetailsContent2"));
            break;
        case "3":
            ProjectDetailsContent = dynamic(() => import("@/components/project/ProjectDetailsContent3"));
            break;
        case "4":
            ProjectDetailsContent = dynamic(() => import("@/components/project/ProjectDetailsContent4"));
            break;
        case "5":
            ProjectDetailsContent = dynamic(() => import("@/components/project/ProjectDetailsContent5"));
            break;
        case "6":
            ProjectDetailsContent = dynamic(() => import("@/components/project/ProjectDetailsContent6"));
            break;
        default:
            return <div>Project not found</div>;
    }

    const projectData = ProjectV1Data.find(project => project.id === parseInt(id as string));
    const pageTitle = projectData?.title || "Project Details";

    return (
        <>
            <ClientLayout>
                <BreadCrumb pageTitle={pageTitle} breadcrumb="Project Details" />
                <div>
                    <ProjectDetailsContent />
                </div>
            </ClientLayout>
        </>
    );
};

export default ProjectDetails;
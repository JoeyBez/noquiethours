import { Dropzone, DropzoneContent, DropzoneEmptyState } from "./dropzone";
import "./SubmissionForm.css"
import { useSupabaseUpload } from "../hooks/use-supabase-upload";

function SubmissionForm(){
    const props = useSupabaseUpload({
        bucketName: 'test',
        path: 'test',
        allowedMimeTypes: ['image/*'],
        maxFiles: 3,
        maxFileSize: 1000 * 1000 * 10, // 10MB,
    })

    return (
        <section>
            <form className="submissionForm" action="">
                <label>
                    Name
                    <input type="name" name="name"/>
                </label>
                <label>
                    Email
                    <input type="email" name="email"/>
                </label>
                <label>
                    Story
                    <textarea name="story" />
                </label>
                <label>
                    Location
                    <input type="location" name="location"/>
                </label>
                <div className="w-[500px]">
                    <Dropzone {...props}>
                        <DropzoneEmptyState />
                        <DropzoneContent />
                    </Dropzone>
                </div>
                <label>
                    Permission to Publish
                    <input type="checkbox" name="permission"/>
                </label>
            </form>
        </section>
    );
}

export default SubmissionForm;
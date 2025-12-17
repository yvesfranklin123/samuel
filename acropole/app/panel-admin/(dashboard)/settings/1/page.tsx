import ProfileSettingsForm from "@/components/panel-admin/settings/ProfileSettingsForm";

export default function SettingsOnePage() {
    return (
        <section className="content-main">
            <div className="content-header">
                <h2 className="content-title">Profile setting</h2>
            </div>
            <ProfileSettingsForm />
        </section>
    );
}
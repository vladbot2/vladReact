import {Image} from 'expo-image';
import {ActivityIndicator, Modal, Platform, Pressable, StyleSheet, Text, View} from 'react-native';

import {HelloWave} from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import {ThemedText} from '@/components/themed-text';
import {ThemedView} from '@/components/themed-view';
import {Link} from 'expo-router';
import {useState} from "react";
import {ICategoryResponse} from "@/types/ICategoryResponse";
import {useDeleteCategoryMutation, useGetCategoriesQuery} from "@/store/apis/categoryApi";
import {IMAGES_URL} from "@/constants/urls";

export default function HomeScreen() {
    const {data, isLoading} = useGetCategoriesQuery();
    const [deleteCategory, {isLoading: isDeleting}] = useDeleteCategoryMutation();
    const [selectedCategory, setSelectedCategory] = useState<ICategoryResponse | null>(null);

    const openDeleteModal = (category: ICategoryResponse) => {
        setSelectedCategory(category);
    };

    const closeDeleteModal = () => {
        if (!isDeleting) {
            setSelectedCategory(null);
        }
    };

    const handleDeleteCategory = async () => {
        if (!selectedCategory) return;

        try {
            await deleteCategory(selectedCategory.id).unwrap();
            setSelectedCategory(null);
        } catch (error) {
            console.log('Delete category error', error);
        }
    };

    return (
        <>
            <ParallaxScrollView
                headerBackgroundColor={{light: '#A1CEDC', dark: '#1D3D47'}}
                headerImage={
                    <Image
                        source={require('@/assets/images/partial-react-logo.png')}
                        style={styles.reactLogo}
                    />
                }>
                <ThemedView style={styles.titleContainer}>
                    <Text className="font-medium text-sky-500">Список категорій</Text>
                    <HelloWave/>
                </ThemedView>

                <ThemedView style={styles.stepContainer}>
                    <ThemedText type="subtitle">Категорії</ThemedText>
                    <ThemedText>
                        Тут можна переглянути всі категорії та видалити непотрібну.
                    </ThemedText>
                </ThemedView>

                <ThemedView style={styles.stepContainer}>
                    <Link href="/(tabs)/explore">
                        <ThemedText type="defaultSemiBold">Додати нову категорію</ThemedText>
                    </Link>
                    <ThemedText>
                        {`Для розробки можна використати `}
                        <ThemedText type="defaultSemiBold">
                            {Platform.select({
                                ios: 'cmd + d',
                                android: 'cmd + m',
                                web: 'F12',
                            })}
                        </ThemedText>
                        .
                    </ThemedText>
                </ThemedView>

                <ThemedView className="px-5 pt-5 flex-row flex-wrap justify-between">
                    {isLoading ? (
                        <View style={styles.loaderBox}>
                            <ActivityIndicator size="large" color="#0ea5e9" />
                            <Text style={styles.loaderText}>Loading...</Text>
                        </View>
                    ) : (
                        data?.map((category: ICategoryResponse) => (
                            <View
                                key={category.id}
                                className="bg-white dark:bg-neutral-900 rounded-2xl shadow w-[48%] mb-4 overflow-hidden"
                            >
                                <Image
                                    source={{ uri: IMAGES_URL + `/${category.image}` }}
                                    contentFit="cover"
                                    style={{ width: '100%', height: 128 }}
                                    onError={(e) => console.log('Image error:', e)}
                                />

                                <View className="p-3">
                                    <Text className="font-bold text-base dark:text-white">
                                        {category.name}
                                    </Text>
                                    <Text className="text-gray-500 text-sm mt-1" numberOfLines={3}>
                                        {category.description}
                                    </Text>

                                    <Pressable
                                        style={styles.deleteButton}
                                        onPress={() => openDeleteModal(category)}
                                    >
                                        <Text style={styles.deleteButtonText}>Видалити</Text>
                                    </Pressable>
                                </View>
                            </View>
                        ))
                    )}
                </ThemedView>
            </ParallaxScrollView>

            <Modal
                transparent
                animationType="fade"
                visible={!!selectedCategory}
                onRequestClose={closeDeleteModal}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Підтвердження</Text>
                        <Text style={styles.modalText}>
                            Ви впевнені, що хочете видалити категорію "{selectedCategory?.name}"?
                        </Text>

                        {isDeleting ? (
                            <View style={styles.modalLoader}>
                                <ActivityIndicator size="large" color="#ef4444" />
                                <Text style={styles.loaderText}>Loading...</Text>
                            </View>
                        ) : (
                            <View style={styles.modalButtons}>
                                <Pressable style={styles.cancelButton} onPress={closeDeleteModal}>
                                    <Text style={styles.cancelButtonText}>Ні</Text>
                                </Pressable>
                                <Pressable style={styles.confirmButton} onPress={handleDeleteCategory}>
                                    <Text style={styles.confirmButtonText}>Так</Text>
                                </Pressable>
                            </View>
                        )}
                    </View>
                </View>
            </Modal>
        </>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    stepContainer: {
        gap: 8,
        marginBottom: 8,
    },
    loaderBox: {
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 24,
        gap: 10,
    },
    loaderText: {
        fontSize: 16,
        color: '#475569',
    },
    reactLogo: {
        height: 178,
        width: 290,
        bottom: 0,
        left: 0,
        position: 'absolute',
    },
    deleteButton: {
        marginTop: 12,
        backgroundColor: '#ef4444',
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: 'center',
    },
    deleteButtonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    modalContent: {
        width: '100%',
        maxWidth: 360,
        backgroundColor: '#ffffff',
        borderRadius: 24,
        padding: 24,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 12,
        color: '#0f172a',
    },
    modalText: {
        fontSize: 16,
        lineHeight: 24,
        textAlign: 'center',
        color: '#334155',
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    modalLoader: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        paddingVertical: 12,
    },
    cancelButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 14,
        paddingVertical: 12,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#334155',
        fontSize: 16,
        fontWeight: '600',
    },
    confirmButton: {
        flex: 1,
        backgroundColor: '#ef4444',
        borderRadius: 14,
        paddingVertical: 12,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700',
    },
});
